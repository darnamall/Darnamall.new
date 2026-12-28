import {
  Camera,
  LogIn,
  LogOut,
  Plus,
  Shield,
  Store,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import {
  CATEGORY_LABELS,
  formatTnd,
  I18N,
  ORDER_STATUS_LABELS,
  STORE_TYPE_LABELS,
} from '../data/translations';
import type {
  AppRoute,
  Lang,
  MarketplaceUser,
  OrderEntity,
  ProductCategory,
  StoreEntity,
  StoreType,
} from '../types/marketplace';
import { MarketplaceArtwork } from './MarketplaceArtwork';

interface ProfileViewProps {
  lang: Lang;
  user: MarketplaceUser;
  isAdmin: boolean;
  stores: StoreEntity[];
  orders: OrderEntity[];
  onUpdateUser: (patch: Partial<MarketplaceUser>) => void;
  onGoogleLogin: () => Promise<unknown>;
  onLogout: () => Promise<void>;
  onCreateStore: (
    input: Omit<
      StoreEntity,
      | 'id'
      | 'ownerId'
      | 'ownerName'
      | 'status'
      | 'rating'
      | 'reviewsCount'
      | 'ordersCount'
      | 'avgFulfillmentHours'
      | 'featured'
      | 'createdAt'
    >
  ) => void;
  onOpenStore: (storeId: string) => void;
  onOpenSellerDashboard: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function ProfileView({
  lang,
  user,
  isAdmin,
  stores,
  orders,
  onUpdateUser,
  onGoogleLogin,
  onLogout,
  onCreateStore,
  onOpenStore,
  onOpenSellerDashboard,
  onNavigate,
}: ProfileViewProps) {
  const t = I18N[lang];
  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user.displayName);
  const [bio, setBio] = useState(user.bio);
  const [authError, setAuthError] = useState('');

  // Create store modal
  const [createOpen, setCreateOpen] = useState(false);
  const [storeName, setStoreName] = useState('');
  const [storeDesc, setStoreDesc] = useState('');
  const [storeType, setStoreType] = useState<StoreType>('classic');
  const [storeCat, setStoreCat] = useState<ProductCategory>('maison');
  const [storeCity, setStoreCity] = useState('Tunis');
  const [storePhone, setStorePhone] = useState('');
  const [storeDelivery, setStoreDelivery] = useState('Livraison 24-48h dans toute la Tunisie.');

  const myStores = stores.filter((s) => s.ownerId === user.uid);
  const myOrders = orders.filter((o) => o.customerId === user.uid);

  const handleImagePick = (field: 'photoUrl' | 'coverUrl', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateUser({ [field]: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ displayName: displayName.trim() || user.displayName, bio: bio.trim() });
    setEditing(false);
  };

  const handleCreateStoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName.trim()) return;
    onCreateStore({
      name: storeName.trim(),
      description: storeDesc.trim(),
      type: storeType,
      category: storeCat,
      specialties: [CATEGORY_LABELS[storeCat][lang]],
      socialLinks: {},
      deliveryInfo: storeDelivery.trim(),
      contactPhone: storePhone.trim() || DARNA_CONFIG.FLOUCI_NUMBER,
      city: storeCity.trim() || 'Tunis',
      artworkKind: storeType === 'traiteur' ? 'pastries' : storeType === 'handmade' ? 'pottery' : 'giftbox',
      isExpressPartner: storeType === 'traiteur',
    });
    setStoreName('');
    setStoreDesc('');
    setCreateOpen(false);
  };

  const handleLogin = async () => {
    setAuthError('');
    try {
      await onGoogleLogin();
    } catch {
      setAuthError(
        lang === 'ar'
          ? 'تم إلغاء تسجيل الدخول أو تعذّر فتح نافذة Google.'
          : 'Connexion Google annulée ou bloquée par le navigateur.'
      );
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Profile cover & header */}
      <div className="overflow-hidden rounded-3xl border border-[#E5E2D9] bg-white shadow-xs">
        <div className="relative h-40 bg-gradient-to-br from-[#022B21] via-[#045643] to-[#02382B] sm:h-48">
          {user.coverUrl && (
            <img src={user.coverUrl} alt="" className="h-full w-full object-cover opacity-75" />
          )}
          <label className="absolute bottom-3 right-3 flex cursor-pointer items-center gap-1.5 rounded-lg bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs hover:bg-black/70">
            <Camera className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'الغلاف' : 'Couverture'}</span>
            <input type="file" accept="image/*" onChange={(e) => handleImagePick('coverUrl', e)} className="hidden" />
          </label>
        </div>

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="relative">
              <div className="h-24 w-24 overflow-hidden rounded-2xl border-4 border-white bg-[#045643] shadow-lg">
                {user.photoUrl ? (
                  <img src={user.photoUrl} alt={user.displayName} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-2xl font-extrabold text-[#F2DF9F]">
                    {user.displayName.slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              <label className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#C9A24B] text-[#0E1E19] shadow">
                <Camera className="h-3.5 w-3.5" />
                <input type="file" accept="image/*" onChange={(e) => handleImagePick('photoUrl', e)} className="hidden" />
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              {user.isRealFirebaseAuth ? (
                <button
                  type="button"
                  onClick={() => void onLogout()}
                  className="flex items-center gap-1.5 rounded-lg border border-[#E5E2D9] px-3.5 py-2 text-xs font-bold text-[#0E1E19] hover:bg-[#F2F0EA]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>{lang === 'ar' ? 'خروج' : 'Déconnexion'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleLogin()}
                  className="flex items-center gap-1.5 rounded-lg bg-[#045643] px-4 py-2 text-xs font-bold text-white hover:bg-[#02382B]"
                >
                  <LogIn className="h-3.5 w-3.5 text-[#F2DF9F]" />
                  <span>{lang === 'ar' ? 'تسجيل الدخول بـ Google' : 'Connexion Google'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="flex items-center gap-1.5 rounded-lg bg-[#C9A24B] px-4 py-2 text-xs font-extrabold text-[#0E1E19] hover:bg-[#DFBE6F]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t.createStore}</span>
              </button>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="flex items-center gap-1.5 rounded-lg bg-[#0E1E19] px-4 py-2 text-xs font-bold text-[#F2DF9F] hover:bg-[#1B312A]"
                >
                  <Shield className="h-3.5 w-3.5" />
                  <span>HQ</span>
                </button>
              )}
            </div>
          </div>

          {authError && (
            <p className="mt-3 text-xs font-medium text-[#C8102E]">{authError}</p>
          )}

          <div className="mt-4">
            {editing ? (
              <form onSubmit={handleSaveProfile} className="max-w-md space-y-2.5">
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm font-bold"
                />
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E2D9] p-2.5 text-sm"
                />
                <div className="flex gap-2">
                  <button type="submit" className="rounded-lg bg-[#045643] px-4 py-1.5 text-xs font-bold text-white">
                    {lang === 'ar' ? 'حفظ' : 'Enregistrer'}
                  </button>
                  <button type="button" onClick={() => setEditing(false)} className="rounded-lg border border-[#E5E2D9] px-4 py-1.5 text-xs font-bold">
                    {t.cancel}
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-2xl font-extrabold text-[#0E1E19]">{user.displayName}</h1>
                  <span className="text-xs font-semibold text-[#045643]">{user.role.toUpperCase()}</span>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="text-xs font-semibold text-[#52615C] underline hover:text-[#045643]"
                  >
                    {lang === 'ar' ? 'تعديل' : 'Modifier'}
                  </button>
                </div>
                <p className="mt-1 text-sm text-[#52615C]">{user.bio}</p>
              </>
            )}

            <div className="mt-4 flex flex-wrap gap-6 border-t border-[#F0EDE6] pt-4 text-sm">
              <div>
                <span className="font-display font-extrabold text-[#0E1E19] tabular-nums">{user.followersCount}</span>{' '}
                <span className="text-[#52615C]">{lang === 'ar' ? 'متابعون' : 'Abonnés'}</span>
              </div>
              <div>
                <span className="font-display font-extrabold text-[#0E1E19] tabular-nums">{user.followingOwnerIds.length}</span>{' '}
                <span className="text-[#52615C]">{lang === 'ar' ? 'يتابع' : 'Abonnements'}</span>
              </div>
              <div>
                <span className="font-display font-extrabold text-[#045643] tabular-nums">{user.loyaltyPoints}</span>{' '}
                <button type="button" onClick={() => onNavigate('loyalty')} className="text-[#045643] hover:underline">
                  pts DARNA FIDÉLITÉ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Owner's stores (opens dashboard for owner) */}
      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-lg font-extrabold text-[#0E1E19]">
          {lang === 'ar' ? 'متاجري' : 'Mes boutiques'}
        </h2>
        <button
          type="button"
          onClick={onOpenSellerDashboard}
          className="text-xs font-bold text-[#045643] hover:underline"
        >
          {t.sellerDashboard}
        </button>
      </div>

      {myStores.length === 0 ? (
        <div className="mt-3 rounded-2xl border border-dashed border-[#D6D1C4] bg-white p-8 text-center">
          <Store className="mx-auto h-8 w-8 text-[#C9A24B]" />
          <p className="mt-2 text-sm text-[#52615C]">
            {lang === 'ar' ? 'لم تنشئ متجراً بعد. افتح متجرك على دارنا مول الآن.' : 'Vous n’avez pas encore de boutique.'}
          </p>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="mt-4 rounded-xl bg-[#045643] px-5 py-2.5 text-xs font-bold text-white"
          >
            {t.createStore}
          </button>
        </div>
      ) : (
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {myStores.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={onOpenSellerDashboard}
              className="flex items-center gap-4 rounded-2xl border border-[#E5E2D9] bg-white p-4 text-start transition-colors hover:border-[#045643]"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#EFECE3]">
                <MarketplaceArtwork kind={st.artworkKind} imageUrl={st.avatarUrl} alt={st.name} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-base font-extrabold text-[#0E1E19]">{st.name}</p>
                <p className="text-xs text-[#52615C]">
                  {STORE_TYPE_LABELS[st.type][lang]} · {st.status.toUpperCase()}
                </p>
                <p className="mt-1 text-xs font-bold text-[#045643]">{t.manageStore}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Following owners */}
      <h2 className="mt-8 font-display text-lg font-extrabold text-[#0E1E19]">
        {lang === 'ar' ? 'المتاجر التي أتابع أصحابها' : 'Boutiques suivies'}
      </h2>
      <div className="mt-3 flex flex-wrap gap-3">
        {stores
          .filter((s) => user.followingOwnerIds.includes(s.ownerId))
          .map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onOpenStore(s.id)}
              className="rounded-xl border border-[#E5E2D9] bg-white px-4 py-2.5 text-xs font-bold text-[#0E1E19] hover:border-[#045643]"
            >
              {s.name} · {s.ownerName}
            </button>
          ))}
      </div>

      {/* Customer order history */}
      <h2 className="mt-8 font-display text-lg font-extrabold text-[#0E1E19]">
        {lang === 'ar' ? 'سجل طلباتي' : 'Historique de mes commandes'}
      </h2>
      <div className="mt-3 space-y-2.5">
        {myOrders.map((o) => (
          <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E2D9] bg-white p-4 text-sm">
            <div>
              <p className="font-display font-extrabold text-[#045643] tabular-nums">
                {o.id} · {o.storeName}
              </p>
              <p className="text-xs text-[#52615C]">
                {ORDER_STATUS_LABELS[o.status][lang]} · {o.paymentMethod.toUpperCase()} ({o.paymentStatus})
              </p>
            </div>
            <p className="font-display text-base font-extrabold tabular-nums">{formatTnd(o.total, lang)}</p>
          </div>
        ))}
      </div>

      {/* Create Store Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setCreateOpen(false)}>
          <form
            onSubmit={handleCreateStoreSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-[#0E1E19]">{t.createStore}</h3>
              <button type="button" onClick={() => setCreateOpen(false)} className="rounded-lg p-1.5 hover:bg-[#F2F0EA]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <input required value={storeName} onChange={(e) => setStoreName(e.target.value)} placeholder={lang === 'ar' ? 'اسم المتجر *' : 'Nom de la boutique *'} className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm" />
              <textarea required rows={2} value={storeDesc} onChange={(e) => setStoreDesc(e.target.value)} placeholder={lang === 'ar' ? 'وصف المتجر *' : 'Description *'} className="w-full rounded-lg border border-[#E5E2D9] p-3 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={storeType} onChange={(e) => setStoreType(e.target.value as StoreType)} className="h-10 rounded-lg border border-[#E5E2D9] px-2.5 text-sm">
                  {(Object.keys(STORE_TYPE_LABELS) as StoreType[]).map((st) => (
                    <option key={st} value={st}>{STORE_TYPE_LABELS[st][lang]}</option>
                  ))}
                </select>
                <select value={storeCat} onChange={(e) => setStoreCat(e.target.value as ProductCategory)} className="h-10 rounded-lg border border-[#E5E2D9] px-2.5 text-sm">
                  {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((cat) => (
                    <option key={cat} value={cat}>{CATEGORY_LABELS[cat][lang]}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input value={storeCity} onChange={(e) => setStoreCity(e.target.value)} placeholder={lang === 'ar' ? 'المدينة' : 'Ville'} className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm" />
                <input value={storePhone} onChange={(e) => setStorePhone(e.target.value)} placeholder={lang === 'ar' ? 'الهاتف' : 'Téléphone'} className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm tabular-nums" />
              </div>
              <input value={storeDelivery} onChange={(e) => setStoreDelivery(e.target.value)} placeholder={lang === 'ar' ? 'معلومات التوصيل' : 'Conditions de livraison'} className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm" />
            </div>
            <button type="submit" className="mt-5 h-11 w-full rounded-xl bg-[#045643] text-sm font-bold text-white hover:bg-[#02382B]">
              {lang === 'ar' ? 'إرسال للموافقة الإدارية' : 'Soumettre pour approbation'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
