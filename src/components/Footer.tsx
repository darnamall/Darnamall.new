import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { CATEGORY_LABELS, UI_COPY } from '../data/i18n';
import type { ActiveView, CategoryId, Language } from '../types/store';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
  onNavigate: (view: ActiveView, scrollToCatalog?: boolean) => void;
  onSelectCategory: (category: CategoryId) => void;
}

export function Footer({ lang, onToggleLang, onNavigate, onSelectCategory }: FooterProps) {
  const t = UI_COPY[lang];
  const categories: Exclude<CategoryId, 'all'>[] = [
    'electronics',
    'home',
    'kitchen',
    'beauty',
    'fashion',
  ];

  return (
    <footer className="border-t border-[#E5E2D9] bg-[#F4F2EC]">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/1796498123910_27b427f0.jpg"
                alt="Darna Mall"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-[#C9A24B]/60"
              />
              <div>
                <p className="font-display text-lg font-extrabold text-[#045643]">{t.brand}</p>
                <p className="font-sans text-[11px] font-semibold tracking-wider text-[#8C6D24]">
                  DARNA MALL
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#52615C]">
              {t.footerTagline}
            </p>
            <button
              type="button"
              onClick={onToggleLang}
              className="mt-5 inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#D4D0C5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#12201C] hover:border-[#045643] hover:text-[#045643]"
            >
              <Globe className="h-3.5 w-3.5 text-[#045643]" />
              <span>{lang === 'ar' ? 'Passer en Français' : 'التبديل إلى العربية'}</span>
            </button>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#12201C]">{t.footerShop}</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#52615C]">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat);
                      onNavigate('home', true);
                    }}
                    className="hover:text-[#045643] hover:underline"
                  >
                    {CATEGORY_LABELS[cat][lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#12201C]">{t.footerService}</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#52615C]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tracking')}
                  className="hover:text-[#045643] hover:underline"
                >
                  {t.navTracking}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wishlist')}
                  className="hover:text-[#045643] hover:underline"
                >
                  {t.navWishlist}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('seller')}
                  className="hover:text-[#045643] hover:underline"
                >
                  {t.navSeller}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#12201C]">{t.footerContact}</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#52615C]">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#045643]" />
                <span>{lang === 'ar' ? 'تونس العاصمة، تونس' : 'Tunis, Tunisie'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#045643]" />
                <span dir="ltr" className="tabular-nums">+216 71 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#045643]" />
                <span dir="ltr">support@darnamall.tn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DEDAD0] pt-6 text-xs text-[#6B7773]">
          <p>© {new Date().getFullYear()} {t.footerRights}</p>
          <p dir="ltr" className="font-medium">app.darnamall.tn</p>
        </div>
      </div>
    </footer>
  );
}
