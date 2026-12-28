import {
  Handshake,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Store,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_LABELS, formatTnd, I18N } from '../data/translations';
import type { Lang, ProductEntity, StoreEntity } from '../types/marketplace';
import { MarketplaceArtwork } from './MarketplaceArtwork';

interface ProductDetailModalProps {
  lang: Lang;
  product: ProductEntity;
  store?: StoreEntity;
  relatedProducts: ProductEntity[];
  onClose: () => void;
  onOpenStore: (storeId: string) => void;
  onOpenProduct: (product: ProductEntity) => void;
  onAddToCart: (product: ProductEntity, opts: { quantity: number; selectedSize?: string; selectedColor?: string }) => void;
  onBuyNow: (product: ProductEntity, opts: { quantity: number; selectedSize?: string; selectedColor?: string }) => void;
  onSubmitNegotiation: (product: ProductEntity, proposedPrice: number, message: string) => void;
  onOpenChat: (storeId: string) => void;
}

export function ProductDetailModal({
  lang,
  product,
  store,
  relatedProducts,
  onClose,
  onOpenStore,
  onOpenProduct,
  onAddToCart,
  onBuyNow,
  onSubmitNegotiation,
  onOpenChat,
}: ProductDetailModalProps) {
  const t = I18N[lang];
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  // Price negotiation panel
  const [negOpen, setNegOpen] = useState(false);
  const [negPrice, setNegPrice] = useState(String(Math.round(product.price * 0.9)));
  const [negMsg, setNegMsg] = useState('');
  const [negSent, setNegSent] = useState(false);

  const handleNegotiate = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(negPrice);
    if (!numeric || numeric <= 0 || numeric >= product.price) return;
    onSubmitNegotiation(product, numeric, negMsg || (lang === 'ar' ? 'هل يمكن التخفيض قليلاً؟' : 'Serait-il possible de négocier ce prix ?'));
    setNegSent(true);
    setNegOpen(false);
  };

  const gallery = product.images.length > 0 ? product.images : [undefined];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#021A14]/65 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#E5E2D9] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={`absolute top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E2D9] bg-white text-[#0E1E19] hover:bg-[#F0EDE6] ${
            lang === 'ar' ? 'left-4' : 'right-4'
          }`}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto">
          <div className="grid lg:grid-cols-12">
            {/* Multi-image gallery */}
            <div className="bg-[#EFECE3] p-4 sm:p-6 lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white lg:aspect-square">
                <MarketplaceArtwork
                  kind={product.artworkKind}
                  imageUrl={gallery[activeImgIdx]}
                  alt={product.name}
                />
              </div>
              {product.images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto">
                  {product.images.map((url, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                        idx === activeImgIdx ? 'border-[#045643]' : 'border-transparent'
                      }`}
                    >
                      <img src={url} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Purchase details */}
            <div className="p-6 sm:p-8 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#52615C]">
                <span>{CATEGORY_LABELS[product.category][lang]}</span>
                {store && (
                  <>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenStore(store.id);
                      }}
                      className="inline-flex items-center gap-1 font-bold text-[#045643] hover:underline"
                    >
                      <Store className="h-3.5 w-3.5" />
                      {store.name}
                    </button>
                  </>
                )}
              </div>

              <h2 className="mt-2 font-display text-2xl font-extrabold leading-snug text-[#0E1E19]">
                {product.name}
              </h2>

              <div className="mt-2 flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 font-bold text-[#0E1E19] tabular-nums">
                  <Star className="h-4 w-4 fill-[#C9A24B] text-[#C9A24B]" />
                  {product.rating.toFixed(1)} ({product.reviewsCount})
                </span>
                <span>·</span>
                <span className={product.stock > 0 ? 'font-semibold text-[#045643]' : 'font-semibold text-[#C8102E]'}>
                  {product.stock > 0 ? `${t.inStock} (${product.stock})` : t.outOfStock}
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl font-extrabold text-[#045643] tabular-nums">
                  {formatTnd(product.price, lang)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-[#7B8782] line-through tabular-nums">
                    {formatTnd(product.originalPrice, lang)}
                  </span>
                )}
                {product.promoLabel && (
                  <span className="rounded bg-[#C8102E] px-2 py-0.5 text-xs font-bold text-white">
                    {product.promoLabel}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#52615C]">{product.description}</p>

              {/* Specialized details: FOOD / TRAITEUR */}
              {product.foodDetails && (
                <div className="mt-5 rounded-xl border border-[#E5D7B2] bg-[#FAF5E8] p-4 text-xs">
                  <p className="font-display font-bold text-[#045643]">
                    {lang === 'ar' ? 'تفاصيل المنتج الغذائي' : 'Détails culinaires'}
                  </p>
                  <dl className="mt-2 space-y-1.5 text-[#3F4E49]">
                    <div><strong>{lang === 'ar' ? 'المكونات:' : 'Ingrédients :'}</strong> {product.foodDetails.ingredients}</div>
                    <div><strong>{lang === 'ar' ? 'الوزن:' : 'Poids :'}</strong> {product.foodDetails.weight} · <strong>{lang === 'ar' ? 'الحصص:' : 'Portions :'}</strong> {product.foodDetails.servings}</div>
                    <div><strong>{lang === 'ar' ? 'التحضير:' : 'Préparation :'}</strong> {product.foodDetails.prepTime}</div>
                    <div><strong>{lang === 'ar' ? 'شروط التوصيل:' : 'Livraison :'}</strong> {product.foodDetails.deliveryConditions}</div>
                  </dl>
                </div>
              )}

              {/* Specialized details: HANDMADE */}
              {product.handmadeDetails && (
                <div className="mt-5 rounded-xl border border-[#E5E2D9] bg-[#F4F2EC] p-4 text-xs">
                  <p className="font-display font-bold text-[#045643]">
                    {lang === 'ar' ? 'تفاصيل الصناعة اليدوية' : 'Détails artisanaux'}
                  </p>
                  <dl className="mt-2 space-y-1.5 text-[#3F4E49]">
                    <div><strong>{lang === 'ar' ? 'الخامات:' : 'Matériaux :'}</strong> {product.handmadeDetails.materials}</div>
                    <div><strong>{lang === 'ar' ? 'التخصيص:' : 'Personnalisable :'}</strong> {product.handmadeDetails.customizable ? (lang === 'ar' ? 'نعم' : 'Oui') : (lang === 'ar' ? 'لا' : 'Non')}</div>
                    <div><strong>{lang === 'ar' ? 'مدة التحضير:' : 'Délai :'}</strong> {product.handmadeDetails.prepTime}</div>
                  </dl>
                </div>
              )}

              {/* Sizes */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-xs font-bold text-[#0E1E19]">
                    {lang === 'ar' ? 'المقاس' : 'Taille'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-9 rounded-lg border px-3.5 text-xs font-bold ${
                          selectedSize === size
                            ? 'border-[#045643] bg-[#045643] text-white'
                            : 'border-[#E5E2D9] bg-white text-[#0E1E19]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Colors */}
              {product.colors && product.colors.length > 0 && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-bold text-[#0E1E19]">
                    {lang === 'ar' ? 'اللون' : 'Couleur'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`min-h-9 rounded-lg border px-3.5 text-xs font-bold ${
                          selectedColor === color
                            ? 'border-[#045643] bg-[#EBF2F0] text-[#045643]'
                            : 'border-[#E5E2D9] bg-white text-[#0E1E19]'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Buy CTAs */}
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex h-12 items-center rounded-xl border border-[#E5E2D9] bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="flex h-full w-10 items-center justify-center hover:bg-[#F2F0EA]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-9 text-center font-display text-sm font-bold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                    className="flex h-full w-10 items-center justify-center hover:bg-[#F2F0EA]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.stock <= 0}
                  onClick={() => onAddToCart(product, { quantity: qty, selectedSize, selectedColor })}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#045643] px-5 text-sm font-bold text-white hover:bg-[#02382B] disabled:opacity-50"
                >
                  <ShoppingBag className="h-4 w-4 text-[#F2DF9F]" />
                  <span>{t.addToCart}</span>
                </button>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  disabled={product.stock <= 0}
                  onClick={() => onBuyNow(product, { quantity: qty, selectedSize, selectedColor })}
                  className="h-10 rounded-xl bg-[#C9A24B] px-3 text-xs font-extrabold text-[#0E1E19] hover:bg-[#DFBE6F] disabled:opacity-50"
                >
                  {t.buyNow}
                </button>
                <button
                  type="button"
                  onClick={() => setNegOpen((prev) => !prev)}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#045643] bg-white px-3 text-xs font-bold text-[#045643] hover:bg-[#EBF2F0]"
                >
                  <Handshake className="h-3.5 w-3.5" />
                  <span>{t.negotiatePrice}</span>
                </button>
                {store && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenChat(store.id);
                    }}
                    className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#D6D1C4] bg-white px-3 text-xs font-bold text-[#0E1E19] hover:border-[#045643]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.navChat}</span>
                  </button>
                )}
              </div>

              {/* Price Negotiation Form */}
              {negSent && (
                <p className="mt-3 rounded-lg bg-[#EBF2F0] px-3 py-2 text-xs font-semibold text-[#045643]">
                  {lang === 'ar'
                    ? 'تم إرسال عرض السعر إلى البائع، يمكنك متابعته من لوحة البائع أو الإشعارات.'
                    : 'Votre proposition de prix a été envoyée au vendeur.'}
                </p>
              )}
              {negOpen && (
                <form onSubmit={handleNegotiate} className="mt-4 space-y-2.5 rounded-xl border border-[#E5D7B2] bg-[#FAF5E8] p-4">
                  <label className="block text-xs font-bold text-[#0E1E19]">
                    {lang === 'ar' ? `السعر المقترح (أقل من ${product.price} د.ت)` : `Prix proposé (< ${product.price} TND)`}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={Math.max(1, product.price - 1)}
                    value={negPrice}
                    onChange={(e) => setNegPrice(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#D6D1C4] bg-white px-3 text-sm tabular-nums"
                  />
                  <input
                    type="text"
                    value={negMsg}
                    onChange={(e) => setNegMsg(e.target.value)}
                    placeholder={lang === 'ar' ? 'رسالة قصيرة للبائع (اختياري)' : 'Message au vendeur (optionnel)'}
                    className="h-10 w-full rounded-lg border border-[#D6D1C4] bg-white px-3 text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#045643] px-4 py-2 text-xs font-bold text-white hover:bg-[#02382B]"
                  >
                    {lang === 'ar' ? 'إرسال العرض' : 'Envoyer l’offre'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Related products */}
          {relatedProducts.length > 0 && (
            <div className="border-t border-[#E5E2D9] bg-white p-6 sm:p-8">
              <h3 className="font-display text-base font-extrabold text-[#0E1E19]">
                {t.relatedProducts}
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {relatedProducts.slice(0, 4).map((rp) => (
                  <button
                    key={rp.id}
                    type="button"
                    onClick={() => onOpenProduct(rp)}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#E5E2D9] bg-[#FAF9F6] text-start hover:border-[#045643]"
                  >
                    <div className="aspect-[4/3] w-full">
                      <MarketplaceArtwork kind={rp.artworkKind} imageUrl={rp.images[0]} alt={rp.name} />
                    </div>
                    <div className="p-2.5">
                      <p className="truncate font-display text-xs font-bold text-[#0E1E19]">{rp.name}</p>
                      <p className="mt-0.5 text-xs font-extrabold text-[#045643] tabular-nums">
                        {formatTnd(rp.price, lang)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
