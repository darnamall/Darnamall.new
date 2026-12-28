import { Check, CheckCircle2, Copy, ShieldCheck, Upload, X } from 'lucide-react';
import { useState } from 'react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import { formatTnd, I18N } from '../data/translations';
import { TUNISIA_GOVERNORATES } from '../data/tunisia';
import type {
  CartState,
  Lang,
  LoyaltyReward,
  MarketplaceUser,
  OrderEntity,
  PaymentMethod,
  ProductEntity,
} from '../types/marketplace';

interface CheckoutModalProps {
  lang: Lang;
  user: MarketplaceUser;
  cart: CartState;
  products: ProductEntity[];
  rewards: LoyaltyReward[];
  onClose: () => void;
  onSubmitOrder: (input: {
    customerName: string;
    customerPhone: string;
    governorateId: string;
    city: string;
    address: string;
    notes?: string;
    paymentMethod: PaymentMethod;
    transactionRef: string;
    proofUrl?: string;
    shippingFee: number;
  }) => { ok: boolean; order?: OrderEntity; error?: string };
}

export function CheckoutModal({
  lang,
  user,
  cart,
  products,
  rewards,
  onClose,
  onSubmitOrder,
}: CheckoutModalProps) {
  const t = I18N[lang];
  const [name, setName] = useState(user.displayName);
  const [phone, setPhone] = useState(user.phone ?? '');
  const [govId, setGovId] = useState(user.governorateId || 'tunis');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState(user.address ?? '');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('flouci');
  const [txRef, setTxRef] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [createdOrder, setCreatedOrder] = useState<OrderEntity | null>(null);

  const gov = TUNISIA_GOVERNORATES.find((g) => g.id === govId) ?? TUNISIA_GOVERNORATES[0];
  const officialNumber =
    paymentMethod === 'flouci' ? DARNA_CONFIG.FLOUCI_NUMBER : DARNA_CONFIG.D17_NUMBER;

  const subtotal = cart.items.reduce((s, ci) => {
    const p = products.find((x) => x.id === ci.productId);
    return p ? s + (ci.negotiatedUnitPrice ?? p.price) * ci.quantity : s;
  }, 0);
  const reward = rewards.find((r) => r.id === cart.appliedRewardId && r.active);
  let loyaltyDiscount = 0;
  let shippingFee = subtotal >= DARNA_CONFIG.FREE_DELIVERY_THRESHOLD_TND ? 0 : gov.shippingFee;
  if (reward && user.loyaltyPoints >= reward.pointsCost) {
    if (reward.type === 'discount_fixed') loyaltyDiscount = Math.min(subtotal, reward.value);
    if (reward.type === 'discount_pct') loyaltyDiscount = Math.round((subtotal * reward.value) / 100);
    if (reward.type === 'free_shipping') shippingFee = 0;
  }
  const total = Math.max(0, subtotal - loyaltyDiscount + shippingFee);

  const handleCopy = () => {
    navigator.clipboard?.writeText(officialNumber);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleProof = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setProofUrl(reader.result);
    };
    reader.readAsDataURL(f);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^[24579]\d{7}$/.test(cleanPhone)) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال رقم هاتف تونسي صحيح (8 أرقام).'
          : 'Veuillez saisir un numéro tunisien valide à 8 chiffres.'
      );
      return;
    }
    const res = onSubmitOrder({
      customerName: name,
      customerPhone: cleanPhone,
      governorateId: govId,
      city,
      address,
      notes,
      paymentMethod,
      transactionRef: txRef,
      proofUrl: proofUrl || undefined,
      shippingFee: gov.shippingFee,
    });
    if (!res.ok) {
      setError(res.error ?? 'Error');
      return;
    }
    setError('');
    setCreatedOrder(res.order ?? null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#021A14]/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#E5E2D9] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className={`absolute top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E2D9] bg-white ${
            lang === 'ar' ? 'left-4' : 'right-4'
          }`}
        >
          <X className="h-4 w-4" />
        </button>

        {createdOrder ? (
          <div className="p-8 text-center sm:p-12">
            <CheckCircle2 className="mx-auto h-14 w-14 text-[#045643]" />
            <h2 className="mt-4 font-display text-2xl font-extrabold text-[#0E1E19]">
              {lang === 'ar'
                ? 'تم تسجيل طلبك بانتظار التحقق من الدفع'
                : 'Commande enregistrée — Vérification en cours'}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#52615C]">
              {lang === 'ar'
                ? `تم استلام مرجع عملية ${createdOrder.paymentMethod.toUpperCase()} (${createdOrder.paymentRef}). لن يتم تأكيد الدفع قبل التحقق من فريق DARNA ADMIN HQ.`
                : `Votre référence ${createdOrder.paymentMethod.toUpperCase()} (${createdOrder.paymentRef}) a été transmise. La commande sera confirmée dès vérification par DARNA ADMIN HQ.`}
            </p>
            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#E5E2D9] bg-white p-5 text-start text-sm">
              <div className="flex justify-between">
                <span className="text-[#52615C]">{lang === 'ar' ? 'رقم الطلب' : 'Commande'}</span>
                <span className="font-display font-extrabold text-[#045643] tabular-nums">{createdOrder.id}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-[#52615C]">{lang === 'ar' ? 'المبلغ' : 'Montant'}</span>
                <span className="font-bold tabular-nums">{formatTnd(createdOrder.total, lang)}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-[#52615C]">{lang === 'ar' ? 'الرقم الرسمي' : 'Numéro officiel'}</span>
                <span className="font-bold tabular-nums">{officialNumber}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-[#045643] px-7 py-3 text-sm font-bold text-white hover:bg-[#02382B]"
            >
              OK
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-display text-2xl font-extrabold text-[#0E1E19]">
                {t.checkoutTitle}
              </h2>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold">{lang === 'ar' ? 'الاسم الكامل *' : 'Nom complet *'}</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">{lang === 'ar' ? 'الهاتف (8 أرقام) *' : 'Téléphone (8 chiffres) *'}</label>
                  <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="55123456" className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm tabular-nums" />
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold">{lang === 'ar' ? 'الولاية *' : 'Gouvernorat *'}</label>
                  <select value={govId} onChange={(e) => setGovId(e.target.value)} className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm">
                    {TUNISIA_GOVERNORATES.map((g) => (
                      <option key={g.id} value={g.id}>{lang === 'ar' ? g.nameAr : g.nameFr}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">{lang === 'ar' ? 'المدينة / المعتمدية *' : 'Ville / Délégation *'}</label>
                  <input required value={city} onChange={(e) => setCity(e.target.value)} className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm" />
                </div>
              </div>

              <div className="mt-3">
                <label className="mb-1 block text-xs font-bold">{lang === 'ar' ? 'العنوان الكامل *' : 'Adresse détaillée *'}</label>
                <input required value={address} onChange={(e) => setAddress(e.target.value)} className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm" />
              </div>

              <div className="mt-3">
                <label className="mb-1 block text-xs font-bold">{lang === 'ar' ? 'ملاحظات (اختياري)' : 'Instructions (optionnel)'}</label>
                <input value={notes} onChange={(e) => setNotes(e.target.value)} className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm" />
              </div>

              {/* Official Payment Method Selection: Flouci / D17 (SAME NUMBER 28013199) */}
              <div className="mt-6">
                <p className="mb-2 text-xs font-bold text-[#0E1E19]">{t.selectPayment}</p>
                <div className="grid grid-cols-2 gap-3">
                  {(['flouci', 'd17'] as PaymentMethod[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`rounded-xl border p-3.5 text-start transition-colors ${
                        paymentMethod === m
                          ? 'border-[#045643] bg-[#EBF2F0]'
                          : 'border-[#E5E2D9] bg-white hover:border-[#045643]/50'
                      }`}
                    >
                      <p className="font-display text-base font-extrabold uppercase text-[#045643]">
                        {m}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#0E1E19] tabular-nums">
                        {m === 'flouci' ? DARNA_CONFIG.FLOUCI_NUMBER : DARNA_CONFIG.D17_NUMBER}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Official payment instructions box */}
                <div className="mt-4 rounded-2xl border border-[#C9A24B]/50 bg-[#02382B] p-4 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold text-[#F2DF9F]">
                        {paymentMethod.toUpperCase()} — {t.officialNumber}
                      </p>
                      <p className="mt-0.5 font-display text-2xl font-extrabold tracking-wider tabular-nums">
                        {officialNumber}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex items-center gap-1.5 rounded-lg bg-[#C9A24B] px-3 py-2 text-xs font-bold text-[#0E1E19] hover:bg-[#DFBE6F]"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? (lang === 'ar' ? 'تم النسخ' : 'Copié') : (lang === 'ar' ? 'نسخ' : 'Copier')}</span>
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#D4E6DF]">
                    {paymentMethod === 'flouci'
                      ? t.paymentInstructionsFlouci
                      : t.paymentInstructionsD17}
                  </p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold">{t.txRefLabel}</label>
                    <input
                      required
                      value={txRef}
                      onChange={(e) => setTxRef(e.target.value)}
                      placeholder={paymentMethod === 'flouci' ? 'FLC-123456' : 'D17-123456'}
                      className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm uppercase tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">{t.proofLabel}</label>
                    <label className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#C9C4B8] bg-white px-3 text-xs font-semibold text-[#52615C] hover:border-[#045643]">
                      <Upload className="h-3.5 w-3.5" />
                      <span className="truncate">
                        {proofUrl ? (lang === 'ar' ? 'تم إرفاق الإثبات' : 'Preuve jointe') : (lang === 'ar' ? 'رفع صورة' : 'Joindre')}
                      </span>
                      <input type="file" accept="image/*" onChange={handleProof} className="hidden" />
                    </label>
                  </div>
                </div>
              </div>

              {error && (
                <p className="mt-4 rounded-lg bg-[#C8102E]/10 px-3 py-2 text-xs font-semibold text-[#C8102E]">
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-col justify-between border-t border-[#E5E2D9] bg-white p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-s">
              <div>
                <h3 className="font-display text-base font-extrabold text-[#0E1E19]">
                  {lang === 'ar' ? 'ملخص الدفع' : 'Récapitulatif'}
                </h3>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#52615C]">{lang === 'ar' ? 'المجموع الفرعي' : 'Sous-total'}</dt>
                    <dd className="tabular-nums font-medium">{formatTnd(subtotal, lang)}</dd>
                  </div>
                  {loyaltyDiscount > 0 && (
                    <div className="flex justify-between text-[#045643]">
                      <dt>{lang === 'ar' ? 'خصم DARNA FIDÉLITÉ' : 'Remise fidélité'}</dt>
                      <dd className="tabular-nums font-bold">-{formatTnd(loyaltyDiscount, lang)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-[#52615C]">{lang === 'ar' ? 'التوصيل' : 'Livraison'}</dt>
                    <dd className="tabular-nums font-medium">
                      {shippingFee === 0 ? (lang === 'ar' ? 'مجاني' : 'Gratuite') : formatTnd(shippingFee, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#EEEBE3] pt-3 text-lg font-extrabold">
                    <dt>{lang === 'ar' ? 'المبلغ المستحق' : 'Total à régler'}</dt>
                    <dd className="text-[#045643] tabular-nums">{formatTnd(total, lang)}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="h-12 w-full rounded-xl bg-[#045643] text-sm font-bold text-white hover:bg-[#02382B]"
                >
                  {t.confirmOrderBtn}
                </button>
                <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-[#52615C]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#045643]" />
                  <span>{t.paymentNotice}</span>
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
