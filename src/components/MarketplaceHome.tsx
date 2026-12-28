import {
  Award,
  Check,
  Gift,
  Plus,
  Radio,
  Star,
  Store,
  UserPlus,
  Zap,
} from 'lucide-react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import { CATEGORY_LABELS, formatTnd, I18N, STORE_TYPE_LABELS } from '../data/translations';
import type {
  AppRoute,
  HomepageSectionsConfig,
  Lang,
  ProductEntity,
  StoreEntity,
} from '../types/marketplace';
import { HorizontalCarousel } from './HorizontalCarousel';
import { MarketplaceArtwork } from './MarketplaceArtwork';

interface MarketplaceHomeProps {
  lang: Lang;
  stores: StoreEntity[];
  products: ProductEntity[];
  followingOwnerIds: string[];
  homepageConfig: HomepageSectionsConfig;
  onOpenProduct: (product: ProductEntity) => void;
  onOpenStore: (storeId: string) => void;
  onQuickAdd: (product: ProductEntity) => void;
  onToggleFollowOwner: (ownerId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

function ProductTile({
  product,
  store,
  lang,
  dark = false,
  onOpenProduct,
  onQuickAdd,
}: {
  product: ProductEntity;
  store?: StoreEntity;
  lang: Lang;
  dark?: boolean;
  onOpenProduct: (p: ProductEntity) => void;
  onQuickAdd: (p: ProductEntity) => void;
}) {
  return (
    <article
      className={`group flex w-[235px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-transform duration-200 hover:-translate-y-0.5 sm:w-[258px] ${
        dark
          ? 'border-white/15 bg-white/10 text-white backdrop-blur-sm'
          : 'border-[#E5E2D9] bg-white text-[#0E1E19] hover:shadow-[0_12px_28px_-14px_rgba(4,86,67,0.2)]'
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenProduct(product)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenProduct(product);
          }
        }}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#EFECE3]"
      >
        <MarketplaceArtwork
          kind={product.artworkKind}
          imageUrl={product.images[0]}
          alt={product.name}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {product.promoLabel && (
          <span
            className={`absolute top-2.5 rounded-md bg-[#C8102E] px-2 py-0.5 text-[11px] font-bold text-white ${
              lang === 'ar' ? 'right-2.5' : 'left-2.5'
            }`}
          >
            {product.promoLabel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div
          className={`flex items-center justify-between gap-2 text-[11px] ${
            dark ? 'text-[#CBE0D9]' : 'text-[#52615C]'
          }`}
        >
          <span className="truncate">{store?.name ?? CATEGORY_LABELS[product.category][lang]}</span>
          <span className="flex shrink-0 items-center gap-0.5 font-semibold tabular-nums">
            <Star className="h-3 w-3 fill-[#C9A24B] text-[#C9A24B]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className={`mt-1.5 line-clamp-2 text-start font-display text-sm font-bold leading-snug ${
            dark ? 'text-white hover:text-[#F2DF9F]' : 'text-[#0E1E19] hover:text-[#045643]'
          }`}
        >
          {product.name}
        </button>

        <div className="mt-auto pt-3">
          <div
            className={`flex items-end justify-between gap-2 border-t pt-3 ${
              dark ? 'border-white/15' : 'border-[#F0EDE6]'
            }`}
          >
            <div>
              <p
                className={`font-display text-base font-extrabold tabular-nums leading-none ${
                  dark ? 'text-[#F2DF9F]' : 'text-[#045643]'
                }`}
              >
                {formatTnd(product.price, lang)}
              </p>
              {product.originalPrice && (
                <p
                  className={`mt-1 text-[11px] line-through tabular-nums ${
                    dark ? 'text-[#B2CBC2]' : 'text-[#7B8782]'
                  }`}
                >
                  {formatTnd(product.originalPrice, lang)}
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={!product.available || product.stock <= 0}
              onClick={() => onQuickAdd(product)}
              aria-label={I18N[lang].addToCart}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                dark
                  ? 'bg-[#C9A24B] text-[#0E1E19] hover:bg-[#E6C775]'
                  : 'bg-[#045643] text-white hover:bg-[#02382B]'
              } disabled:opacity-40`}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function MarketplaceHome({
  lang,
  stores,
  products,
  followingOwnerIds,
  homepageConfig,
  onOpenProduct,
  onOpenStore,
  onQuickAdd,
  onToggleFollowOwner,
  onNavigate,
}: MarketplaceHomeProps) {
  const t = I18N[lang];
  const approvedStores = stores.filter((s) => s.status === 'approved');
  const storeMap = new Map(approvedStores.map((s) => [s.id, s]));
  const approvedProducts = products.filter((p) => storeMap.has(p.storeId));

  const featuredProducts = approvedProducts.filter((p) => p.isFeatured);
  const seasonalProducts = approvedProducts.filter((p) => p.isSeasonal);
  const promoProducts = approvedProducts.filter(
    (p) => (p.originalPrice && p.originalPrice > p.price) || p.promoType !== 'none'
  );
  const expressProducts = approvedProducts.filter((p) => p.isExpress);

  const quickNav = [
    { id: 'express' as AppRoute, label: t.navExpress, icon: Zap },
    { id: 'live' as AppRoute, label: t.navLive, icon: Radio },
    { id: 'loyalty' as AppRoute, label: t.navLoyalty, icon: Gift },
    { id: 'awards' as AppRoute, label: `DARNA ${t.weeklyAwards}`, icon: Award },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:space-y-12 sm:px-6 sm:py-8">
      {/* Compact Luxury Mall Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[#C9A24B]/30 bg-gradient-to-br from-[#022B21] via-[#045643] to-[#02382B] p-6 text-white shadow-xl sm:p-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 80% 25%, #E6CF8E 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
          aria-hidden="true"
        />
        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-display text-xs font-semibold tracking-wider text-[#F2DF9F]">
              {DARNA_CONFIG.APP_NAME} · {DARNA_CONFIG.SLOGAN}
            </p>
            <h1
              className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'ar' ? homepageConfig.heroHeadlineAr : homepageConfig.heroHeadlineFr}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D4E6DF] sm:text-base">
              {lang === 'ar'
                ? 'تسوّق من المتاجر التونسية، الحلويات المنزلية، الأزياء، والحرفيين مع الدفع المعتمد عبر Flouci و D17 على الرقم 28013199.'
                : 'Explorez les boutiques tunisiennes, traiteurs, créateurs mode et artisans avec paiement vérifié via Flouci & D17 (28013199).'}
            </p>

            {/* Quick experience bar */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {quickNav.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="flex min-h-10 items-center gap-2 rounded-xl border border-[#C9A24B]/40 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-[#C9A24B] hover:text-[#0E1E19]"
                  >
                    <Icon className="h-4 w-4 text-[#F2DF9F]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden justify-center lg:col-span-4 lg:flex">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#C9A24B]/40 p-3">
              <img
                src={DARNA_CONFIG.LOGO_PATH}
                alt="DARNA MALL"
                className="h-full w-full rounded-full object-cover shadow-2xl ring-2 ring-[#C9A24B]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 1. À la une */}
      {homepageConfig.showFeatured && (
        <HorizontalCarousel
          title={t.secFeatured}
          subtitle={t.secFeaturedSub}
          lang={lang}
        >
          {featuredProducts.map((p) => (
            <ProductTile
              key={p.id}
              product={p}
              store={storeMap.get(p.storeId)}
              lang={lang}
              onOpenProduct={onOpenProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </HorizontalCarousel>
      )}

      {/* 2. Zone fêtes et saisons */}
      {homepageConfig.showSeasonal && (
        <HorizontalCarousel
          title={t.secSeasonal}
          subtitle={t.secSeasonalSub}
          lang={lang}
          variant="seasonal"
        >
          {seasonalProducts.map((p) => (
            <ProductTile
              key={p.id}
              product={p}
              store={storeMap.get(p.storeId)}
              lang={lang}
              onOpenProduct={onOpenProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </HorizontalCarousel>
      )}

      {/* 3. Les promos */}
      {homepageConfig.showPromos && (
        <HorizontalCarousel
          title={t.secPromos}
          subtitle={t.secPromosSub}
          lang={lang}
        >
          {promoProducts.map((p) => (
            <ProductTile
              key={p.id}
              product={p}
              store={storeMap.get(p.storeId)}
              lang={lang}
              onOpenProduct={onOpenProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </HorizontalCarousel>
      )}

      {/* 4. DARNA EXPRESS */}
      {homepageConfig.showExpress && (
        <HorizontalCarousel
          title={t.secExpress}
          subtitle={t.secExpressSub}
          lang={lang}
          variant="express"
          actionLabel={t.seeAll}
          onAction={() => onNavigate('express')}
        >
          {expressProducts.map((p) => (
            <ProductTile
              key={p.id}
              product={p}
              store={storeMap.get(p.storeId)}
              lang={lang}
              dark
              onOpenProduct={onOpenProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </HorizontalCarousel>
      )}

      {/* 5. Les boutiques */}
      {homepageConfig.showStores && (
        <HorizontalCarousel
          title={t.secStores}
          subtitle={t.secStoresSub}
          lang={lang}
        >
          {approvedStores.map((store) => {
            const isFollowing = followingOwnerIds.includes(store.ownerId);
            const count = products.filter((p) => p.storeId === store.id).length;
            return (
              <article
                key={store.id}
                className="flex w-[265px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:w-[290px]"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenStore(store.id)}
                  onKeyDown={(e) => e.key === 'Enter' && onOpenStore(store.id)}
                  className="relative h-28 cursor-pointer overflow-hidden bg-gradient-to-br from-[#065F4A] to-[#022A20]"
                >
                  <MarketplaceArtwork
                    kind={store.artworkKind}
                    imageUrl={store.coverUrl}
                    alt={store.name}
                    className="opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02251C]/80 via-transparent to-transparent" />
                  <div
                    className={`absolute bottom-2.5 flex items-center gap-1 text-xs font-bold text-[#F2DF9F] ${
                      lang === 'ar' ? 'right-3' : 'left-3'
                    }`}
                  >
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <span className="tabular-nums">{store.rating.toFixed(1)}</span>
                    <span className="text-white/80">· {store.city}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenStore(store.id)}
                        className="truncate text-start font-display text-base font-extrabold text-[#0E1E19] hover:text-[#045643]"
                      >
                        {store.name}
                      </button>
                      <p className="text-xs text-[#52615C]">
                        {STORE_TYPE_LABELS[store.type][lang]} · {count}{' '}
                        {lang === 'ar' ? 'منتج' : 'articles'}
                      </p>
                    </div>
                    <Store className="h-4 w-4 shrink-0 text-[#C9A24B]" />
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52615C]">
                    {store.description}
                  </p>

                  <div className="mt-auto flex items-center gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenStore(store.id)}
                      className="flex-1 rounded-lg bg-[#045643] py-2 text-xs font-bold text-white hover:bg-[#02382B]"
                    >
                      {t.visitStore}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFollowOwner(store.ownerId)}
                      className={`flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                        isFollowing
                          ? 'border-[#045643] bg-[#EBF2F0] text-[#045643]'
                          : 'border-[#D6D1C4] bg-white text-[#0E1E19] hover:border-[#045643]'
                      }`}
                    >
                      {isFollowing ? <Check className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />}
                      <span>{isFollowing ? t.following : t.follow}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </HorizontalCarousel>
      )}
    </div>
  );
}
