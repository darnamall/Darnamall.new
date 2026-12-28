import { Gift, Minus, Plus, ShoppingBag, Store, Trash2, X } from 'lucide-react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import { formatTnd, I18N } from '../data/translations';
import type {
  CartState,
  Lang,
  LoyaltyReward,
  ProductEntity,
  StoreEntity,
} from '../types/marketplace';
import { MarketplaceArtwork } from './MarketplaceArtwork';

interface CartDrawerProps {
  lang: Lang;
  cart: CartState;
  products: ProductEntity[];
  stores: StoreEntity[];
  rewards: LoyaltyReward[];
  userPoints: number;
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number, selectedSize?: string, selectedColor?: string) => void;
  onClearCart: () => void;
  onApplyReward: (rewardId?: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  lang,
  cart,
  products,
  stores,
  rewards,
  userPoints,
  onClose,
  onUpdateQty,
  onClearCart,
  onApplyReward,
  onCheckout,
}: CartDrawerProps) {
  const t = I18N[lang];
  const store = stores.find((s) => s.id === cart.storeId);

  const itemsDetailed = cart.items
    .map((ci) => {
      const prod = products.find((p) => p.id === ci.productId);
      return prod ? { ci, prod } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = itemsDetailed.reduce(
    (s, { ci, prod }) => s + (ci.negotiatedUnitPrice ?? prod.price) * ci.quantity,
    0
  );

  const eligibleRewards = rewards.filter((r) => r.active && userPoints >= r.pointsCost);
  const activeReward = eligibleRewards.find((r) => r.id === cart.appliedRewardId);

  let loyaltyDiscount = 0;
  let shippingFee =
    subtotal === 0
      ? 0
      : subtotal >= DARNA_CONFIG.FREE_DELIVERY_THRESHOLD_TND
      ? 0
      : DARNA_CONFIG.STANDARD_DELIVERY_FEE_TND;

  if (activeReward) {
    if (activeReward.type === 'discount_fixed') loyaltyDiscount = Math.min(subtotal, activeReward.value);
    if (activeReward.type === 'discount_pct') loyaltyDiscount = Math.round((subtotal * activeReward.value) / 100);
    if (activeReward.type === 'free_shipping') shippingFee = 0;
  }

  const total = Math.max(0, subtotal - loyaltyDiscount + shippingFee);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#021A14]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl ${
          lang === 'ar' ? 'mr-auto' : 'ml-auto'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E2D9] bg-white px-5 py-4">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#0E1E19]">
              <ShoppingBag className="h-5 w-5 text-[#045643]" />
              <span>{t.cart}</span>
            </h2>
            {store && (
              <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-[#045643]">
                <Store className="h-3.5 w-3.5" />
                <span>{store.name}</span>
              </p>
            )}
          </div>
          <div className="flex items-center gap-1">
            {itemsDetailed.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                title="Vider"
                className="rounded-lg p-2 text-[#7B8782] hover:bg-[#C8102E]/10 hover:text-[#C8102E]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-2 text-[#52615C] hover:bg-[#F2F0EA]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {itemsDetailed.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFECE3] text-[#045643]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 font-display text-base font-bold text-[#0E1E19]">
                {lang === 'ar' ? 'سلتك فارغة حالياً' : 'Votre panier est vide'}
              </p>
              <p className="mt-1 text-xs text-[#52615C]">
                {lang === 'ar'
                  ? 'كل طلب يضم منتجات من متجر واحد فقط.'
                  : 'Chaque commande regroupe les articles d’une seule boutique.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {itemsDetailed.map(({ ci, prod }) => (
                <div
                  key={`${prod.id}-${ci.selectedSize}-${ci.selectedColor}`}
                  className="flex gap-3 rounded-xl border border-[#E5E2D9] bg-white p-3"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#EFECE3]">
                    <MarketplaceArtwork kind={prod.artworkKind} imageUrl={prod.images[0]} alt={prod.name} />
                  </div>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <p className="truncate font-display text-sm font-bold text-[#0E1E19]">{prod.name}</p>
                      <p className="text-[11px] text-[#52615C]">
                        {[ci.selectedSize, ci.selectedColor].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex h-8 items-center rounded-md border border-[#E5E2D9]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(prod.id, -1, ci.selectedSize, ci.selectedColor)}
                          className="flex h-full w-8 items-center justify-center hover:bg-[#F2F0EA]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums">{ci.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(prod.id, 1, ci.selectedSize, ci.selectedColor)}
                          className="flex h-full w-8 items-center justify-center hover:bg-[#F2F0EA]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display text-sm font-extrabold text-[#045643] tabular-nums">
                        {formatTnd((ci.negotiatedUnitPrice ?? prod.price) * ci.quantity, lang)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* DARNA FIDÉLITÉ Redemption Selector */}
              <div className="rounded-xl border border-[#E5D7B2] bg-[#FAF5E8] p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#045643]">
                    <Gift className="h-4 w-4 text-[#C9A24B]" />
                    <span>DARNA FIDÉLITÉ</span>
                  </span>
                  <span className="font-bold text-[#0E1E19] tabular-nums">
                    {userPoints} pts
                  </span>
                </div>
                <select
                  value={cart.appliedRewardId ?? ''}
                  onChange={(e) => onApplyReward(e.target.value || undefined)}
                  className="mt-2 h-9 w-full rounded-lg border border-[#D6C697] bg-white px-2.5 text-xs font-medium"
                >
                  <option value="">
                    {lang === 'ar' ? 'بدون استبدال نقاط' : 'Aucune récompense appliquée'}
                  </option>
                  {eligibleRewards.map((r) => (
                    <option key={r.id} value={r.id}>
                      {lang === 'ar' ? r.titleAr : r.titleFr} ({r.pointsCost} pts)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {itemsDetailed.length > 0 && (
          <div className="border-t border-[#E5E2D9] bg-white p-5">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#52615C]">{lang === 'ar' ? 'المجموع الفرعي' : 'Sous-total'}</dt>
                <dd className="tabular-nums font-medium">{formatTnd(subtotal, lang)}</dd>
              </div>
              {loyaltyDiscount > 0 && (
                <div className="flex justify-between text-[#045643]">
                  <dt>{lang === 'ar' ? 'خصم الوفاء' : 'Remise fidélité'}</dt>
                  <dd className="tabular-nums font-bold">-{formatTnd(loyaltyDiscount, lang)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-[#52615C]">{lang === 'ar' ? 'التوصيل' : 'Livraison'}</dt>
                <dd className="tabular-nums font-medium">
                  {shippingFee === 0 ? (lang === 'ar' ? 'مجاني' : 'Gratuite') : formatTnd(shippingFee, lang)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#EEEBE3] pt-2 text-base font-extrabold">
                <dt>{lang === 'ar' ? 'المجموع النهائي' : 'Total'}</dt>
                <dd className="text-[#045643] tabular-nums">{formatTnd(total, lang)}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 h-12 w-full rounded-xl bg-[#045643] text-sm font-bold text-white hover:bg-[#02382B]"
            >
              {lang === 'ar' ? 'متابعة الدفع عبر Flouci / D17' : 'Payer via Flouci / D17'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
