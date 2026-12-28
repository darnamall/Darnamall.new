import { Plus, Zap } from 'lucide-react';
import { useState } from 'react';
import { formatTnd } from '../data/translations';
import type { Lang, ProductEntity, StoreEntity } from '../types/marketplace';
import { MarketplaceArtwork } from './MarketplaceArtwork';

interface DarnaExpressViewProps {
  lang: Lang;
  products: ProductEntity[];
  stores: StoreEntity[];
  onOpenProduct: (p: ProductEntity) => void;
  onQuickAdd: (p: ProductEntity) => void;
}

type ExpressFilter = 'all' | 'traiteur' | 'fetes' | 'promos' | 'fast';

export function DarnaExpressView({
  lang,
  products,
  stores,
  onOpenProduct,
  onQuickAdd,
}: DarnaExpressViewProps) {
  const [filter, setFilter] = useState<ExpressFilter>('all');
  const storeMap = new Map(stores.map((s) => [s.id, s]));

  const expressPool = products.filter(
    (p) => p.isExpress || p.category === 'traiteur' || p.category === 'fetes' || p.isSeasonal
  );

  const visible = expressPool.filter((p) => {
    if (filter === 'traiteur') return p.category === 'traiteur';
    if (filter === 'fetes') return p.category === 'fetes' || Boolean(p.isSeasonal);
    if (filter === 'promos') return Boolean(p.originalPrice && p.originalPrice > p.price);
    if (filter === 'fast') return Boolean(p.isExpress);
    return true;
  });

  const tabs: { id: ExpressFilter; fr: string; ar: string }[] = [
    { id: 'all', fr: 'Tout Express', ar: 'كل إكسبراس' },
    { id: 'traiteur', fr: 'Traiteur & Cuisine', ar: 'طبخ وحلويات' },
    { id: 'fetes', fr: 'Fêtes & Occasions', ar: 'مناسبات وأعياد' },
    { id: 'promos', fr: 'Offres Flash', ar: 'عروض خاصة' },
    { id: 'fast', fr: 'Livraison Rapide', ar: 'توصيل سريع' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="rounded-3xl border border-[#C9A24B]/40 bg-gradient-to-br from-[#022B21] via-[#045643] to-[#023528] p-7 text-white shadow-xl sm:p-10">
        <div className="flex items-center gap-2 text-[#F2DF9F]">
          <Zap className="h-5 w-5" />
          <span className="font-display text-xs font-bold tracking-wider uppercase">
            DARNA EXPRESS
          </span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-extrabold">
          {lang === 'ar'
            ? 'التوصيل السريع، الحلويات والمناسبات'
            : 'Livraison rapide, Traiteur & Occasions'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#D4E6DF]">
          {lang === 'ar'
            ? 'اختيارات جاهزة للتوصيل السريع خلال 3 إلى 24 ساعة من أفضل الطباخين والمتاجر التونسية.'
            : 'Produits prêts pour une expédition accélérée : traiteurs, pâtisseries, coffrets fêtes et offres promotionnelles.'}
        </p>

        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                filter === tab.id
                  ? 'bg-[#C9A24B] text-[#0E1E19]'
                  : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {lang === 'ar' ? tab.ar : tab.fr}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((p) => (
          <article
            key={p.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white shadow-xs"
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => onOpenProduct(p)}
              onKeyDown={(e) => e.key === 'Enter' && onOpenProduct(p)}
              className="relative aspect-[4/3] cursor-pointer bg-[#EFECE3]"
            >
              <MarketplaceArtwork kind={p.artworkKind} imageUrl={p.images[0]} alt={p.name} />
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-[#045643] px-2 py-0.5 text-[10px] font-bold text-[#F2DF9F]">
                <Zap className="h-3 w-3" /> EXPRESS
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="text-[11px] text-[#52615C]">{storeMap.get(p.storeId)?.name}</p>
              <button
                type="button"
                onClick={() => onOpenProduct(p)}
                className="mt-1 line-clamp-2 text-start font-display text-sm font-bold text-[#0E1E19] hover:text-[#045643]"
              >
                {p.name}
              </button>
              <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                <p className="font-display text-base font-extrabold text-[#045643] tabular-nums">
                  {formatTnd(p.price, lang)}
                </p>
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
