import { Check, Heart, Plus, Star } from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_LABELS, UI_COPY } from '../data/i18n';
import { formatPrice } from '../data/tunisia';
import type { Language, Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductCard({
  product,
  lang,
  isWishlisted,
  onSelect,
  onQuickAdd,
  onToggleWishlist,
}: ProductCardProps) {
  const t = UI_COPY[lang];
  const [justAdded, setJustAdded] = useState(false);

  const name = lang === 'ar' ? product.nameAr : product.nameFr;
  const brand = lang === 'ar' ? product.brandAr : product.brandFr;
  const categoryLabel = CATEGORY_LABELS[product.category][lang];
  const tag = lang === 'ar' ? product.tagAr : product.tagFr;
  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock <= 0) return;
    onQuickAdd(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E2D9] bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-14px_rgba(4,86,67,0.18)]"
    >
      {/* Image frame */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(product)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(product);
          }
        }}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F2F0EA]"
      >
        <ProductArtwork
          artworkId={product.artworkId}
          imageUrl={product.imageUrl}
          alt={name}
          className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />

        {/* Single quiet top-start text tag (no pill cluster) */}
        {(discountPct || tag) && (
          <span
            className={`absolute top-3 text-[11px] font-bold tracking-wide px-2 py-0.5 rounded ${
              lang === 'ar' ? 'right-3' : 'left-3'
            } ${
              discountPct
                ? 'bg-[#C8102E] text-white'
                : 'bg-[#045643]/90 text-[#F5E8C2]'
            }`}
          >
            {discountPct ? `-${discountPct}%` : tag}
          </span>
        )}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
          className={`absolute top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E2D9]/80 bg-white/90 transition-colors duration-150 hover:bg-white ${
            lang === 'ar' ? 'left-3' : 'right-3'
          } ${isWishlisted ? 'text-[#C8102E]' : 'text-[#52615C] hover:text-[#12201C]'}`}
        >
          <Heart className="h-4 w-4" fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Product copy & metadata */}
      <div className="flex flex-1 flex-col p-5">
        {/* Unboxed metadata with typographic separator */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#52615C]">
          <div className="flex items-center gap-1.5 truncate">
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{brand}</span>
          </div>
          <span className="flex shrink-0 items-center gap-1 font-medium text-[#12201C] tabular-nums">
            <Star className="h-3.5 w-3.5 fill-[#C9A24B] text-[#C9A24B]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-2 text-start font-display text-[1.02rem] font-bold leading-snug text-[#12201C] transition-colors hover:text-[#045643]"
        >
          {name}
        </button>

        {/* Bottom aligned price & action row */}
        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-3 border-t border-[#F0EDE6] pt-4">
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold text-[#045643] tabular-nums leading-none">
              {formatPrice(product.price, lang)}
            </span>
            {product.originalPrice && (
              <span className="mt-1 text-xs text-[#7B8782] line-through tabular-nums">
                {formatPrice(product.originalPrice, lang)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={product.stock <= 0}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold transition-colors duration-150 ${
              product.stock <= 0
                ? 'cursor-not-allowed bg-[#EAE7DF] text-[#7B8782]'
                : justAdded
                ? 'bg-[#C9A24B] text-[#12201C]'
                : 'bg-[#045643] text-white hover:bg-[#02382B]'
            }`}
          >
            {product.stock <= 0 ? (
              <span>{t.outOfStock}</span>
            ) : justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{t.added}</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>{t.addToCart}</span>
              </>
            )}
          </button>
          </div>
        </div>
      </div>
    </article>
  );
}
