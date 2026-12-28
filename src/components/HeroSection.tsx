import { ArrowLeft, ArrowRight, ShieldCheck, Truck, RefreshCw, Banknote } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import type { Language } from '../types/store';

interface HeroSectionProps {
  lang: Language;
  onExploreCatalog: () => void;
  onOpenTracking: () => void;
}

export function HeroSection({ lang, onExploreCatalog, onOpenTracking }: HeroSectionProps) {
  const t = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const trustItems = [
    { icon: Truck, title: t.trust1Title, sub: t.trust1Sub },
    { icon: Banknote, title: t.trust2Title, sub: t.trust2Sub },
    { icon: RefreshCw, title: t.trust3Title, sub: t.trust3Sub },
    { icon: ShieldCheck, title: t.trust4Title, sub: t.trust4Sub },
  ];

  return (
    <section className="border-b border-[#E5E2D9] bg-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1
              className="font-display text-3xl font-extrabold leading-[1.22] tracking-tight text-[#12201C] sm:text-4xl lg:text-[2.9rem]"
              style={{ textWrap: 'balance' }}
            >
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52615C] md:text-[1.06rem]">
              {t.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="flex min-h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#045643] px-7 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#02382B]"
              >
                <span>{t.heroCta}</span>
                <ArrowIcon className="h-4 w-4 text-[#E6CF8E]" />
              </button>
              <button
                type="button"
                onClick={onOpenTracking}
                className="flex min-h-12 shrink-0 items-center whitespace-nowrap rounded-lg border border-[#D4D0C5] bg-white px-6 py-3 text-sm font-semibold text-[#12201C] transition-colors duration-150 hover:border-[#045643] hover:text-[#045643]"
              >
                {t.heroSecondary}
              </button>
            </div>
          </div>

          {/* Flagship brand showcase visual */}
          <div className="relative overflow-hidden rounded-2xl border border-[#02382B]/15 bg-gradient-to-br from-[#06634D] via-[#044A39] to-[#022A20] lg:col-span-6 lg:min-h-[390px]">
            {/* Subtle geometric architectural grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.09]"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 20%, #E6CF8E 1px, transparent 1px), radial-gradient(circle at 80% 80%, #E6CF8E 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col items-center justify-center p-8 md:p-12">
              <div className="relative flex items-center justify-center">
                {/* Decorative double hairline gold rings echoing the logo */}
                <div
                  className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#C9A24B]/25 sm:h-72 sm:w-72"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute h-52 w-52 rounded-full border border-[#C9A24B]/40 sm:h-60 sm:w-60"
                  aria-hidden="true"
                />
                <img
                  src="/assets/aistudio/1796498123910_27b427f0.jpg"
                  alt="دارنا مول — Darna Mall"
                  className="relative h-44 w-44 rounded-full object-cover shadow-2xl ring-2 ring-[#C9A24B]/80 sm:h-52 sm:w-52"
                />
              </div>

              <div className="gold-hairline mt-8 h-px w-48" aria-hidden="true" />
              <p className="mt-4 font-display text-center text-sm font-medium tracking-wide text-[#F3E6C3]">
                {lang === 'ar'
                  ? 'إلكترونيات · ديكور المنزل · المطبخ · العطور · الأزياء'
                  : 'High-Tech · Maison · Cuisine · Parfums · Mode'}
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column hairline trust strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E5E2D9] pt-8 lg:grid-cols-4 lg:gap-8">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EBF2F0] text-[#045643]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#12201C]">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#52615C]">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
