import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../data/i18n';
import type { ActiveView, Language } from '../types/store';

interface HeaderProps {
  lang: Language;
  activeView: ActiveView;
  cartCount: number;
  announcementVisible: boolean;
  onDismissAnnouncement: () => void;
  onNavigate: (view: ActiveView, scrollToCatalog?: boolean) => void;
  onOpenCart: () => void;
}

export function Header({
  lang,
  activeView,
  cartCount,
  announcementVisible,
  onDismissAnnouncement,
  onNavigate,
  onOpenCart,
}: HeaderProps) {
  const t = UI_COPY[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: string; label: string; active: boolean; action: () => void }[] = [
    {
      id: 'home',
      label: t.navHome,
      active: activeView === 'home',
      action: () => {
        onNavigate('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'shop',
      label: t.navShop,
      active: false,
      action: () => onNavigate('home', true),
    },
    {
      id: 'wishlist',
      label: t.navWishlist,
      active: activeView === 'wishlist',
      action: () => onNavigate('wishlist'),
    },
    {
      id: 'tracking',
      label: t.navTracking,
      active: activeView === 'tracking',
      action: () => onNavigate('tracking'),
    },
    {
      id: 'seller',
      label: t.navSeller,
      active: activeView === 'seller',
      action: () => onNavigate('seller'),
    },
  ];

  return (
    <div className="sticky top-0 z-40">
      {announcementVisible && (
        <div className="flex h-9 items-center justify-between gap-3 bg-[#02382B] px-4 text-xs font-medium text-[#F5E8C2] md:px-8">
          <p className="truncate text-center md:flex-1">{t.announcement}</p>
          <button
            type="button"
            onClick={onDismissAnnouncement}
            aria-label={lang === 'ar' ? 'إغلاق التنبيه' : 'Fermer'}
            className="shrink-0 rounded p-1 text-[#E6CF8E] transition-colors hover:bg-white/10"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-zone Top Bar Contract */}
      <header className="border-b border-[#E5E2D9] bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 md:px-8">
          {/* Zone 1: Brand mark */}
          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <img
              src="/assets/aistudio/1796498123910_27b427f0.jpg"
              alt="Darna Mall Logo"
              className="h-9 w-9 rounded-full object-cover ring-1 ring-[#C9A24B]/60"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#045643]">
              {t.brand}
            </span>
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Navigation principale'}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  item.active
                    ? 'text-[#045643] font-semibold'
                    : 'text-[#52615C] hover:text-[#12201C]'
                }`}
              >
                {item.label}
                {item.active && (
                  <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#045643]" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              className="flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#045643] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#02382B]"
            >
              <ShoppingBag className="h-4 w-4 text-[#E6CF8E]" />
              <span>{t.cartBtn}</span>
              <span className="tabular-nums font-semibold text-[#E6CF8E]">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E2D9] text-[#12201C] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <nav className="border-t border-[#E5E2D9] bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.action();
                    setMobileMenuOpen(false);
                  }}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-start text-sm font-medium ${
                    item.active
                      ? 'bg-[#EBF2F0] text-[#045643] font-semibold'
                      : 'text-[#12201C] hover:bg-[#F2F0EA]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
