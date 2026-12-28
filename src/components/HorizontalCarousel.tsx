import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import type { Lang } from '../types/marketplace';

interface HorizontalCarouselProps {
  title: string;
  subtitle?: string;
  lang: Lang;
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'default' | 'express' | 'seasonal';
  children: React.ReactNode;
}

export function HorizontalCarousel({
  title,
  subtitle,
  lang,
  actionLabel,
  onAction,
  variant = 'default',
  children,
}: HorizontalCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: 'prev' | 'next') => {
    const el = railRef.current;
    if (!el) return;
    const distance = 320;
    const sign = lang === 'ar' ? -1 : 1;
    el.scrollBy({
      left: (dir === 'next' ? distance : -distance) * sign,
      behavior: 'smooth',
    });
  };

  const wrapperClass =
    variant === 'express'
      ? 'rounded-3xl border border-[#C9A24B]/35 bg-gradient-to-br from-[#02382B] via-[#045643] to-[#02251C] p-6 text-white sm:p-8'
      : variant === 'seasonal'
      ? 'rounded-3xl border border-[#E5D7B2] bg-gradient-to-br from-[#FAF5E8] via-[#FFFFFF] to-[#F3F0E6] p-6 sm:p-8'
      : '';

  return (
    <section className={wrapperClass}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            className={`font-display text-2xl font-extrabold tracking-tight sm:text-[1.7rem] ${
              variant === 'express' ? 'text-white' : 'text-[#0E1E19]'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`mt-1 text-sm ${
                variant === 'express' ? 'text-[#CBE0D9]' : 'text-[#52615C]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                variant === 'express'
                  ? 'bg-[#C9A24B] text-[#0E1E19] hover:bg-[#E2C273]'
                  : 'border border-[#D6D1C4] bg-white text-[#045643] hover:border-[#045643]'
              }`}
            >
              {actionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollRail('prev')}
            aria-label="Prev"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              variant === 'express'
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-[#DFDBD0] bg-white text-[#0E1E19] hover:border-[#045643]'
            }`}
          >
            {lang === 'ar' ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => scrollRail('next')}
            aria-label="Next"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              variant === 'express'
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-[#DFDBD0] bg-white text-[#0E1E19] hover:border-[#045643]'
            }`}
          >
            {lang === 'ar' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
      >
        {children}
      </div>
    </section>
  );
}
