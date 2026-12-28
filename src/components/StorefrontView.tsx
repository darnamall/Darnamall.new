import { ArrowLeft, Check, MapPin, MessageCircle, Phone, Plus, Star, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { formatTnd, I18N, STORE_TYPE_LABELS } from '../data/translations';
import type { Lang, ProductEntity, StoreEntity } from '../types/marketplace';
import { MarketplaceArtwork } from './MarketplaceArtwork';

interface StorefrontViewProps {
  lang: Lang;
  store: StoreEntity;
  products: ProductEntity[];
  isFollowingOwner: boolean;
  isOwner: boolean;
  onBack: () => void;
  onToggleFollowOwner: (ownerId: string) => void;
  onOpenProduct: (product: ProductEntity) => void;
  onQuickAdd: (product: ProductEntity) => void;
  onOpenChat: (storeId: string) => void;
  onManageStore: () => void;
}

export function StorefrontView({
  lang,
  store,
  products,
  isFollowingOwner,
  isOwner,
  onBack,
  onToggleFollowOwner,
  onOpenProduct,
  onQuickAdd,
  onOpenChat,
  onManageStore,
}: StorefrontViewProps) {
  const t = I18N[lang];
  const [filterPromo, setFilterPromo] = useState(false);

  const visibleProducts = filterPromo
    ? products.filter((p) => (p.originalPrice && p.originalPrice > p.price) || p.promoType !== 'none')
    : products;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#045643] hover:underline"
      >
        <ArrowLeft className={`h-4 w-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
        <span>{t.navHome}</span>
      </button>

      {/* Cover banner & owner identity */}
      <div className="overflow-hidden rounded-3xl border border-[#E5E2D9] bg-white shadow-sm">
        <div className="relative h-44 bg-gradient-to-br from-[#022B21] via-[#045643] to-[#02382B] sm:h-56">
          <MarketplaceArtwork kind={store.artworkKind} imageUrl={store.coverUrl} alt={store.name} className="opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#02251C]/90 via-[#02251C]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 text-white sm:p-8">
            <div>
              <p className="text-xs font-semibold text-[#F2DF9F]">
                {STORE_TYPE_LABELS[store.type][lang]} · {store.ownerName}
              </p>
              <h1 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{store.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#D6E6E0]">
                <span className="flex items-center gap-1 font-bold text-[#F2DF9F] tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {store.rating.toFixed(1)} ({store.reviewsCount})
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {store.city}
                </span>
                <span className="flex items-center gap-1 tabular-nums">
                  <Phone className="h-3.5 w-3.5" />
                  {store.contactPhone}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {isOwner ? (
                <button
                  type="button"
                  onClick={onManageStore}
                  className="rounded-xl bg-[#C9A24B] px-5 py-2.5 text-xs font-extrabold text-[#0E1E19] hover:bg-[#DFBE6F]"
                >
                  {t.manageStore}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onToggleFollowOwner(store.ownerId)}
                    className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
                      isFollowingOwner
                        ? 'bg-[#C9A24B] text-[#0E1E19]'
                        : 'border border-white/30 bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    {isFollowingOwner ? <Check className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
                    <span>{isFollowingOwner ? t.following : t.follow}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChat(store.id)}
                    className="flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#045643] hover:bg-[#EBF2F0]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.navChat}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-sm leading-relaxed text-[#52615C]">{store.description}</p>
            <p className="mt-3 text-xs font-medium text-[#045643]">{store.deliveryInfo}</p>
          </div>
          <div className="flex flex-wrap items-start gap-2 text-xs text-[#52615C] lg:col-span-4 lg:justify-end">
            {store.specialties.map((sp) => (
              <span key={sp} className="rounded-md bg-[#F2F0EA] px-2.5 py-1 font-medium text-[#0E1E19]">
                {sp}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Filter toggle & catalog */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex gap-1 rounded-lg bg-[#EFECE3] p-1">
          <button
            type="button"
            onClick={() => setFilterPromo(false)}
            className={`rounded-md px-3.5 py-1.5 text-xs font-bold ${
              !filterPromo ? 'bg-white text-[#045643] shadow-xs' : 'text-[#52615C]'
            }`}
          >
            {lang === 'ar' ? 'كل المنتجات' : 'Tous les produits'} ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterPromo(true)}
            className={`rounded-md px-3.5 py-1.5 text-xs font-bold ${
              filterPromo ? 'bg-white text-[#045643] shadow-xs' : 'text-[#52615C]'
            }`}
          >
            {lang === 'ar' ? 'العروض' : 'Promos'}
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((p) => (
          <article
            key={p.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white"
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => onOpenProduct(p)}
              onKeyDown={(e) => e.key === 'Enter' && onOpenProduct(p)}
              className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-[#EFECE3]"
            >
              <MarketplaceArtwork kind={p.artworkKind} imageUrl={p.images[0]} alt={p.name} />
              {p.promoLabel && (
                <span className="absolute top-2.5 left-2.5 rounded-md bg-[#C8102E] px-2 py-0.5 text-[11px] font-bold text-white">
                  {p.promoLabel}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-4">
              <button
                type="button"
                onClick={() => onOpenProduct(p)}
                className="line-clamp-2 text-start font-display text-sm font-bold text-[#0E1E19] hover:text-[#045643]"
              >
                {p.name}
              </button>
              <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                <div>
                  <p className="font-display text-base font-extrabold text-[#045643] tabular-nums">
                    {formatTnd(p.price, lang)}
                  </p>
                  {p.originalPrice && (
                    <p className="text-[11px] text-[#7B8782] line-through tabular-nums">
                      {formatTnd(p.originalPrice, lang)}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onQuickAdd(p)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#045643] text-white hover:bg-[#02382B]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
