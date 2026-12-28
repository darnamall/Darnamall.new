import {
  Activity,
  Award,
  Bot,
  Briefcase,
  Calendar,
  CheckCircle2,
  CreditCard,
  Gift,
  Headphones,
  LayoutDashboard,
  LayoutTemplate,
  Megaphone,
  MessageSquare,
  Package,
  Radio,
  Settings,
  Shield,
  ShoppingBag,
  Store,
  Users,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import { formatTnd, ORDER_STATUS_LABELS } from '../data/translations';
import type {
  AdminStaffMember,
  AIAgentEntry,
  AuditLogEntry,
  AwardWinnerRecord,
  ConversationEntity,
  FeaturedPromoRequest,
  HomepageSectionsConfig,
  Lang,
  LiveSession,
  LoyaltyReward,
  OrderEntity,
  OrderStatus,
  PaymentRecord,
  ProductEntity,
  SeasonalEvent,
  SocialPromoRequest,
  StoreEntity,
  StoreStatus,
  SupportTicket,
} from '../types/marketplace';

type AdminModule =
  | 'overview'
  | 'users'
  | 'stores'
  | 'products'
  | 'orders'
  | 'payments'
  | 'promotions'
  | 'awards'
  | 'loyalty'
  | 'social'
  | 'support'
  | 'chats'
  | 'live'
  | 'content'
  | 'events'
  | 'agents'
  | 'boardroom'
  | 'journal'
  | 'settings';

interface AdminHQViewProps {
  lang: Lang;
  isAuthorized: boolean;
  isSuperOwner: boolean;
  currentEmail: string;
  stores: StoreEntity[];
  products: ProductEntity[];
  orders: OrderEntity[];
  payments: PaymentRecord[];
  featuredRequests: FeaturedPromoRequest[];
  socialRequests: SocialPromoRequest[];
  rewards: LoyaltyReward[];
  awardsHistory: AwardWinnerRecord[];
  supportTickets: SupportTicket[];
  conversations: ConversationEntity[];
  liveSessions: LiveSession[];
  events: SeasonalEvent[];
  aiAgents: AIAgentEntry[];
  auditLogs: AuditLogEntry[];
  staff: AdminStaffMember[];
  homepageConfig: HomepageSectionsConfig;
  onUpdateStoreStatus: (storeId: string, status: StoreStatus) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onReviewPayment: (paymentId: string, decision: 'approved' | 'rejected') => void;
  onReviewFeatured: (reqId: string, status: 'approved' | 'rejected') => void;
  onUpdateSocialStatus: (reqId: string, status: SocialPromoRequest['status']) => void;
  onToggleReward: (rewardId: string) => void;
  onToggleEvent: (eventId: string) => void;
  onToggleAgent: (agentId: string) => void;
  onResolveTicket: (ticketId: string) => void;
  onUpdateHomepage: (patch: Partial<HomepageSectionsConfig>) => void;
  onAddStaff: (member: AdminStaffMember) => void;
}

const MODULES: { id: AdminModule; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: '1. Overview', icon: LayoutDashboard },
  { id: 'users', label: '2. Users', icon: Users },
  { id: 'stores', label: '3. Stores', icon: Store },
  { id: 'products', label: '4. Products', icon: Package },
  { id: 'orders', label: '5. Orders', icon: ShoppingBag },
  { id: 'payments', label: '6. Payments', icon: CreditCard },
  { id: 'promotions', label: '7. Promotions', icon: Megaphone },
  { id: 'awards', label: '8. DARNA AWARDS', icon: Award },
  { id: 'loyalty', label: '9. DARNA FIDÉLITÉ', icon: Gift },
  { id: 'social', label: '10. Social Media', icon: Megaphone },
  { id: 'support', label: '11. Support', icon: Headphones },
  { id: 'chats', label: '12. Chat Supervision', icon: MessageSquare },
  { id: 'live', label: '13. DARNA LIVE', icon: Radio },
  { id: 'content', label: '14. Content CMS', icon: LayoutTemplate },
  { id: 'events', label: '15. Events', icon: Calendar },
  { id: 'agents', label: '16. AI Agents', icon: Bot },
  { id: 'boardroom', label: '17. Boardroom', icon: Briefcase },
  { id: 'journal', label: '18. Activity Journal', icon: Activity },
  { id: 'settings', label: '19. Settings', icon: Settings },
];

export function AdminHQView(props: AdminHQViewProps) {
  const { lang, isAuthorized, isSuperOwner, currentEmail } = props;
  const [active, setActive] = useState<AdminModule>('overview');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffName, setStaffName] = useState('');

  if (!isAuthorized) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#C8102E]/30 bg-white p-10 shadow-sm">
          <Shield className="mx-auto h-12 w-12 text-[#C8102E]" />
          <h1 className="mt-4 font-display text-2xl font-extrabold text-[#0E1E19]">
            DARNA ADMIN HQ — Accès restreint
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#52615C]">
            {lang === 'ar'
              ? `هذه المساحة محمية ومخصصة حصرياً لمالك المنصة (${DARNA_CONFIG.OWNER_EMAIL}) والفريق الإداري المعتمد.`
              : `Cette interface est strictement protégée et réservée au Super Owner (${DARNA_CONFIG.OWNER_EMAIL}) et aux administrateurs autorisés.`}
          </p>
        </div>
      </div>
    );
  }

  const pendingPayments = props.payments.filter((p) => p.status === 'pending').length;
  const pendingStores = props.stores.filter((s) => s.status === 'pending').length;
  const gmv = props.orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="min-h-[82vh] bg-[#F1EFE9]">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        {/* Sidebar: All 19 Modules */}
        <aside className="border-b border-[#02382B]/15 bg-[#022B21] p-4 text-white lg:col-span-3 xl:col-span-2 lg:min-h-[82vh]">
          <div className="mb-4 border-b border-white/15 pb-3">
            <p className="font-display text-sm font-extrabold text-[#F2DF9F]">DARNA ADMIN HQ</p>
            <p className="truncate text-[10px] text-[#CBE0D9]">
              {isSuperOwner ? 'SUPER OWNER' : 'ADMIN'} · {currentEmail}
            </p>
          </div>
          <nav className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
            {MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(m.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-start text-xs font-semibold transition-colors ${
                    active === m.id
                      ? 'bg-[#C9A24B] text-[#0E1E19] font-bold'
                      : 'text-[#D6E6E0] hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="whitespace-nowrap">{m.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main workspace */}
        <main className="p-5 sm:p-8 lg:col-span-9 xl:col-span-10">
          {active === 'overview' && (
            <div className="space-y-6">
              <h1 className="font-display text-2xl font-extrabold text-[#0E1E19]">
                DARNA MALL HQ — Overview
              </h1>
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                <div className="rounded-2xl border border-[#E5E2D9] bg-white p-5">
                  <p className="text-xs text-[#52615C]">Volume Commandes</p>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#045643] tabular-nums">{formatTnd(gmv, lang)}</p>
                </div>
                <div className="rounded-2xl border border-[#E5E2D9] bg-white p-5">
                  <p className="text-xs text-[#52615C]">Paiements en attente</p>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#C8102E] tabular-nums">{pendingPayments}</p>
                </div>
                <div className="rounded-2xl border border-[#E5E2D9] bg-white p-5">
                  <p className="text-xs text-[#52615C]">Boutiques à approuver</p>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#C9A24B] tabular-nums">{pendingStores}</p>
                </div>
                <div className="rounded-2xl border border-[#E5E2D9] bg-white p-5">
                  <p className="text-xs text-[#52615C]">Produits actifs</p>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#0E1E19] tabular-nums">{props.products.length}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-[#C9A24B]/40 bg-[#02382B] p-5 text-white text-sm">
                <p className="font-bold text-[#F2DF9F]">Configuration financière officielle</p>
                <p className="mt-1 text-xs text-[#D4E6DF] tabular-nums">
                  Super Owner : {DARNA_CONFIG.OWNER_EMAIL} · Contact : {DARNA_CONFIG.CONTACT_EMAIL} · Flouci : {DARNA_CONFIG.FLOUCI_NUMBER} · D17 : {DARNA_CONFIG.D17_NUMBER}
                </p>
              </div>
            </div>
          )}

          {active === 'users' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">2. Gestion des utilisateurs & Staff</h2>
              <div className="mt-4 space-y-2">
                {props.staff.map((st) => (
                  <div key={st.uid} className="flex items-center justify-between rounded-xl border border-[#EEEBE3] p-3 text-sm">
                    <div>
                      <p className="font-bold">{st.name}</p>
                      <p className="text-xs text-[#52615C]">{st.email}</p>
                    </div>
                    <span className="font-bold uppercase text-[#045643] text-xs">{st.role}</span>
                  </div>
                ))}
              </div>
              {isSuperOwner && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!staffEmail.trim()) return;
                    props.onAddStaff({ uid: `stf-${Date.now()}`, email: staffEmail.trim(), name: staffName.trim() || staffEmail.trim(), role: 'admin' });
                    setStaffEmail('');
                    setStaffName('');
                  }}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  <input value={staffName} onChange={(e) => setStaffName(e.target.value)} placeholder="Nom" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm" />
                  <input required type="email" value={staffEmail} onChange={(e) => setStaffEmail(e.target.value)} placeholder="Email staff" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm" />
                  <button type="submit" className="h-10 rounded-lg bg-[#045643] px-4 text-xs font-bold text-white">Ajouter Admin</button>
                </form>
              )}
            </div>
          )}

          {active === 'stores' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">3. Approbation & Gestion des boutiques</h2>
              <div className="mt-4 space-y-3">
                {props.stores.map((s) => (
                  <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEEBE3] p-4 text-sm">
                    <div>
                      <p className="font-bold">{s.name} ({s.city})</p>
                      <p className="text-xs text-[#52615C]">{s.ownerName} · {s.type} · Statut : <strong>{s.status}</strong></p>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => props.onUpdateStoreStatus(s.id, 'approved')} className="rounded-lg bg-[#045643] px-3 py-1.5 text-xs font-bold text-white">Approuver</button>
                      <button type="button" onClick={() => props.onUpdateStoreStatus(s.id, 'suspended')} className="rounded-lg border border-[#C8102E]/40 px-3 py-1.5 text-xs font-bold text-[#C8102E]">Suspendre</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'products' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">4. Produits ({props.products.length})</h2>
              <div className="mt-4 space-y-2 max-h-[60vh] overflow-y-auto">
                {props.products.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-xl border border-[#EEEBE3] p-3 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-bold">{p.name}</p>
                      <p className="text-xs text-[#52615C] tabular-nums">{formatTnd(p.price, lang)} · Stock: {p.stock}</p>
                    </div>
                    <button type="button" onClick={() => props.onDeleteProduct(p.id)} className="text-xs font-bold text-[#C8102E] hover:underline">Supprimer</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'orders' && (
            <div className="overflow-x-auto rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">5. Commandes</h2>
              <table className="mt-4 w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E5E2D9] text-start text-xs text-[#52615C]">
                    <th className="pb-2 text-start">ID</th>
                    <th className="pb-2 text-start">Boutique</th>
                    <th className="pb-2 text-start">Client</th>
                    <th className="pb-2 text-start">Total</th>
                    <th className="pb-2 text-start">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE6]">
                  {props.orders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-bold text-[#045643] tabular-nums">{o.id}</td>
                      <td className="py-3">{o.storeName}</td>
                      <td className="py-3">{o.customerName}</td>
                      <td className="py-3 font-bold tabular-nums">{formatTnd(o.total, lang)}</td>
                      <td className="py-3">
                        <select value={o.status} onChange={(e) => props.onUpdateOrderStatus(o.id, e.target.value as OrderStatus)} className="h-8 rounded border border-[#E5E2D9] px-2 text-xs">
                          {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((st) => <option key={st} value={st}>{ORDER_STATUS_LABELS[st][lang]}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {active === 'payments' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">6. Paiements — Flouci & D17 ({DARNA_CONFIG.FLOUCI_NUMBER})</h2>
              <p className="mt-1 text-xs text-[#52615C]">Vérification manuelle anti-doublon requise avant toute confirmation de commande.</p>
              <div className="mt-4 space-y-3">
                {props.payments.map((pay) => (
                  <div key={pay.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EEEBE3] p-4 text-sm">
                    <div>
                      <p className="font-display font-extrabold text-[#045643] tabular-nums">
                        {pay.id} · {pay.method.toUpperCase()} ({pay.officialNumber}) · {formatTnd(pay.amount, lang)}
                      </p>
                      <p className="text-xs text-[#52615C] tabular-nums">
                        Réf : <strong>{pay.transactionRef}</strong> · Commande : {pay.orderId} · {pay.payerName} · Statut : <strong>{pay.status}</strong>
                      </p>
                      {pay.proofUrl && <img src={pay.proofUrl} alt="Preuve" className="mt-2 h-20 rounded-lg border border-[#E5E2D9] object-cover" />}
                    </div>
                    {pay.status === 'pending' && (
                      <div className="flex gap-2">
                        <button type="button" onClick={() => props.onReviewPayment(pay.id, 'approved')} className="inline-flex items-center gap-1 rounded-lg bg-[#045643] px-3 py-2 text-xs font-bold text-white">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Valider
                        </button>
                        <button type="button" onClick={() => props.onReviewPayment(pay.id, 'rejected')} className="inline-flex items-center gap-1 rounded-lg bg-[#C8102E] px-3 py-2 text-xs font-bold text-white">
                          <XCircle className="h-3.5 w-3.5" /> Rejeter
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'promotions' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">7. Mises en avant payantes (1j=2 / 3j=5 / 7j=10 TND)</h2>
              <div className="mt-4 space-y-3">
                {props.featuredRequests.map((r) => (
                  <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEEBE3] p-4 text-sm">
                    <div>
                      <p className="font-bold">{r.productName} ({r.storeName})</p>
                      <p className="text-xs text-[#52615C]">{r.days} jours · {r.priceTnd} TND · Réf {r.transactionRef} · {r.status}</p>
                    </div>
                    {r.status === 'pending' && (
                      <div className="flex gap-2">
                        <button type="button" onClick={() => props.onReviewFeatured(r.id, 'approved')} className="rounded-lg bg-[#045643] px-3 py-1.5 text-xs font-bold text-white">Approuver</button>
                        <button type="button" onClick={() => props.onReviewFeatured(r.id, 'rejected')} className="rounded-lg bg-[#C8102E] px-3 py-1.5 text-xs font-bold text-white">Refuser</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'social' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">10. Promotions Facebook & Instagram (5 / 10 TND)</h2>
              <div className="mt-4 space-y-3">
                {props.socialRequests.map((r) => (
                  <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEEBE3] p-4 text-sm">
                    <div>
                      <p className="font-bold">{r.productName} — {r.mediaType.toUpperCase()} ({r.priceTnd} TND)</p>
                      <p className="text-xs text-[#52615C]">{r.storeName} · Réf {r.transactionRef} · {r.status}</p>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => props.onUpdateSocialStatus(r.id, 'approved')} className="rounded-lg bg-[#045643] px-3 py-1.5 text-xs font-bold text-white">Approuver</button>
                      <button type="button" onClick={() => props.onUpdateSocialStatus(r.id, 'published')} className="rounded-lg bg-[#C9A24B] px-3 py-1.5 text-xs font-bold text-[#0E1E19]">Publié</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'awards' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">8. DARNA AWARDS (cycle lundi)</h2>
              <div className="mt-4 space-y-2.5 text-sm">
                {props.awardsHistory.map((w) => (
                  <div key={w.weekId} className="flex justify-between rounded-xl border border-[#EEEBE3] p-3">
                    <span className="font-bold">{w.weekId} — {w.storeName}</span>
                    <span className="font-extrabold text-[#045643] tabular-nums">{w.score} pts</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'loyalty' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">9. Règles DARNA FIDÉLITÉ</h2>
              <div className="mt-4 space-y-2.5">
                {props.rewards.map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-xl border border-[#EEEBE3] p-3 text-sm">
                    <span><strong>{r.titleFr}</strong> ({r.pointsCost} pts · {r.code})</span>
                    <button type="button" onClick={() => props.onToggleReward(r.id)} className={`rounded-lg px-3 py-1 text-xs font-bold ${r.active ? 'bg-[#045643] text-white' : 'bg-[#E5E2D9]'}`}>
                      {r.active ? 'Actif' : 'Inactif'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'support' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">11. Support client ({DARNA_CONFIG.CONTACT_EMAIL})</h2>
              <div className="mt-4 space-y-3">
                {props.supportTickets.map((tk) => (
                  <div key={tk.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEEBE3] p-4 text-sm">
                    <div>
                      <p className="font-bold">{tk.subject} — {tk.name}</p>
                      <p className="text-xs text-[#52615C]">{tk.message}</p>
                    </div>
                    {tk.status === 'open' && (
                      <button type="button" onClick={() => props.onResolveTicket(tk.id)} className="rounded-lg bg-[#045643] px-3 py-1.5 text-xs font-bold text-white">Résoudre</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'chats' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">12. Supervision des conversations ({props.conversations.length})</h2>
              <div className="mt-4 space-y-2.5 text-sm">
                {props.conversations.map((c) => (
                  <div key={c.id} className="rounded-xl border border-[#EEEBE3] p-4">
                    <p className="font-bold">{c.customerName} ↔ {c.storeName}</p>
                    <p className="text-xs text-[#52615C]">{c.messages.length} messages · Dernier : {c.messages.at(-1)?.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'live' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">13. DARNA LIVE — Supervision</h2>
              <div className="mt-4 space-y-3 text-sm">
                {props.liveSessions.map((ls) => (
                  <div key={ls.id} className="rounded-xl border border-[#EEEBE3] p-4">
                    <p className="font-bold">{ls.storeName} — {ls.status.toUpperCase()} ({ls.viewerCount} viewers)</p>
                    <p className="text-xs text-[#52615C]">Room: {ls.roomName} · {ls.supervisorName} · {ls.moderatorNames.join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'content' && (
            <div className="space-y-4 rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">14. Gestion du contenu (Page d’accueil)</h2>
              {(
                [
                  ['showFeatured', '1. À la une'],
                  ['showSeasonal', '2. Zone fêtes et saisons'],
                  ['showPromos', '3. Les promos'],
                  ['showExpress', '4. DARNA EXPRESS'],
                  ['showStores', '5. Les boutiques'],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex items-center justify-between rounded-xl border border-[#EEEBE3] p-3 text-sm font-semibold">
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={props.homepageConfig[key]}
                    onChange={(e) => props.onUpdateHomepage({ [key]: e.target.checked })}
                  />
                </label>
              ))}
            </div>
          )}

          {active === 'events' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">15. Événements & Occasions</h2>
              <div className="mt-4 space-y-2.5">
                {props.events.map((ev) => (
                  <div key={ev.id} className="flex items-center justify-between rounded-xl border border-[#EEEBE3] p-4 text-sm">
                    <div>
                      <p className="font-bold">{ev.titleFr} · {ev.titleAr}</p>
                      <p className="text-xs text-[#52615C]">{ev.subtitleFr}</p>
                    </div>
                    <button type="button" onClick={() => props.onToggleEvent(ev.id)} className={`rounded-lg px-3 py-1 text-xs font-bold ${ev.active ? 'bg-[#045643] text-white' : 'bg-[#E5E2D9]'}`}>
                      {ev.active ? 'Actif' : 'Inactif'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'agents' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">16. AI Agents</h2>
              <div className="mt-4 space-y-3">
                {props.aiAgents.map((ag) => (
                  <div key={ag.id} className="flex items-center justify-between rounded-xl border border-[#EEEBE3] p-4 text-sm">
                    <div>
                      <p className="font-bold">{ag.name} ({ag.domain})</p>
                      <p className="text-xs text-[#52615C]">{ag.lastSummary}</p>
                    </div>
                    <button type="button" onClick={() => props.onToggleAgent(ag.id)} className={`rounded-lg px-3 py-1 text-xs font-bold ${ag.enabled ? 'bg-[#045643] text-white' : 'bg-[#E5E2D9]'}`}>
                      {ag.enabled ? 'Activé' : 'Pause'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'boardroom' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6 text-sm">
              <h2 className="font-display text-xl font-extrabold">17. Boardroom — Synthèse exécutive</h2>
              <p className="mt-3 text-[#52615C]">
                GMV suivi : <strong>{formatTnd(gmv, lang)}</strong> · Boutiques approuvées : <strong>{props.stores.filter((s) => s.status === 'approved').length}</strong> · Tickets ouverts : <strong>{props.supportTickets.filter((t) => t.status === 'open').length}</strong>.
              </p>
            </div>
          )}

          {active === 'journal' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold">18. Journal d’activité (Audit immutable)</h2>
              <ul className="mt-4 space-y-2 text-xs">
                {props.auditLogs.map((log) => (
                  <li key={log.id} className="flex flex-wrap justify-between gap-2 rounded-lg border border-[#EEEBE3] p-3">
                    <span><strong>{log.action}</strong> — {log.target}</span>
                    <span className="text-[#52615C]">{log.actorEmail} · {new Date(log.createdAt).toLocaleString('fr-FR')}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {active === 'settings' && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6 text-sm">
              <h2 className="font-display text-xl font-extrabold">19. Paramètres plateforme (protégés Super Owner)</h2>
              <dl className="mt-4 divide-y divide-[#F0EDE6]">
                <div className="flex justify-between py-3"><dt>OWNER_EMAIL</dt><dd className="font-bold">{DARNA_CONFIG.OWNER_EMAIL}</dd></div>
                <div className="flex justify-between py-3"><dt>CONTACT_EMAIL</dt><dd className="font-bold">{DARNA_CONFIG.CONTACT_EMAIL}</dd></div>
                <div className="flex justify-between py-3"><dt>FLOUCI_NUMBER</dt><dd className="font-bold tabular-nums">{DARNA_CONFIG.FLOUCI_NUMBER}</dd></div>
                <div className="flex justify-between py-3"><dt>D17_NUMBER</dt><dd className="font-bold tabular-nums">{DARNA_CONFIG.D17_NUMBER}</dd></div>
              </dl>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
