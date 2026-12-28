import {
  Award,
  Bell,
  Globe,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import { CATEGORY_LABELS, formatTnd, I18N } from '../data/translations';
import { matchesNormalizedQuery } from '../lib/arabicSearch';
import type {
  AppNotification,
  AppRoute,
  Lang,
  ProductEntity,
  StoreEntity,
} from '../types/marketplace';
import { MarketplaceArtwork } from './MarketplaceArtwork';

interface TopHeaderProps {
  lang: Lang;
  products: ProductEntity[];
  stores: StoreEntity[];
  notifications: AppNotification[];
  cartCount: number;
  userDisplayName: string;
  onToggleLang: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenProduct: (product: ProductEntity) => void;
  onOpenCart: () => void;
  onMarkAllRead: () => void;
}

export function TopHeader({
  lang,
  products,
  stores,
  notifications,
  cartCount,
  userDisplayName,
  onToggleLang,
  onNavigate,
  onOpenProduct,
  onOpenCart,
  onMarkAllRead,
}: TopHeaderProps) {
  const t = I18N[lang];
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const approvedStoreMap = useMemo(() => {
    const map = new Map<string, StoreEntity>();
    stores.filter((s) => s.status === 'approved').forEach((s) => map.set(s.id, s));
    return map;
  }, [stores]);

  // Real global FR/AR normalized product search across ALL approved stores
  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return products
      .filter((p) => approvedStoreMap.has(p.storeId))
      .filter((p) => {
        const store = approvedStoreMap.get(p.storeId);
        return matchesNormalizedQuery(
          [
            p.name,
            p.description,
            store?.name,
            CATEGORY_LABELS[p.category].fr,
            CATEGORY_LABELS[p.category].ar,
            p.seasonTag,
          ],
          query
        );
      })
      .slice(0, 7);
  }, [products, approvedStoreMap, query]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C9A24B]/30 bg-gradient-to-r from-[#022F24] via-[#045643] to-[#023529] text-white shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-3 sm:gap-4 sm:px-6">
        {/* DARNA MALL Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#E6CF8E]"
        >
          <img
            src={DARNA_CONFIG.LOGO_PATH}
            alt="DARNA MALL"
            className="h-9 w-9 rounded-full object-cover ring-2 ring-[#C9A24B]/80 sm:h-10 sm:w-10"
          />
          <span className="hidden flex-col text-start sm:flex">
            <span className="font-display text-sm font-extrabold tracking-wide text-white leading-none">
              {lang === 'ar' ? DARNA_CONFIG.APP_NAME_AR : DARNA_CONFIG.APP_NAME}
            </span>
            <span className="mt-0.5 text-[10px] font-medium text-[#E6CF8E] leading-none">
              {DARNA_CONFIG.SLOGAN}
            </span>
          </span>
        </button>

        {/* Weekly Awards Access */}
        <button
          type="button"
          onClick={() => onNavigate('awards')}
          title={t.weeklyAwards}
          className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-[#C9A24B]/40 bg-white/10 px-3 py-2 text-xs font-semibold text-[#F5E8C2] transition-colors hover:bg-white/20 md:flex"
        >
          <Award className="h-4 w-4 text-[#E6CF8E]" />
          <span className="whitespace-nowrap">{t.weeklyAwards}</span>
        </button>

        {/* GLOBAL PRODUCT SEARCH — INTEGRATED INSIDE THE SAME TOP HEADER */}
        <div className="relative flex-1 min-w-0">
          <Search
            className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#E6CF8E] ${
              lang === 'ar' ? 'right-3' : 'left-3'
            }`}
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className={`h-10 w-full rounded-xl border border-[#C9A24B]/35 bg-white/12 text-xs text-white placeholder:text-[#CBE0D9] backdrop-blur-sm transition-colors focus:border-[#E6CF8E] focus:bg-white focus:text-[#0E1E19] focus:placeholder:text-[#6B7773] sm:text-sm ${
              lang === 'ar' ? 'pr-9 pl-8' : 'pl-9 pr-8'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear"
              className={`absolute top-1/2 -translate-y-1/2 rounded p-1 text-[#CBE0D9] hover:text-white ${
                lang === 'ar' ? 'left-2' : 'right-2'
              }`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          {/* Live autocomplete dropdown */}
          {searchFocused && query.trim().length > 0 && (
            <div className="absolute inset-x-0 top-12 z-50 max-h-[68vh] overflow-y-auto rounded-2xl border border-[#E5E2D9] bg-white p-2 text-[#0E1E19] shadow-2xl">
              {searchResults.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-[#52615C]">
                  {t.searchNoResults}
                </div>
              ) : (
                <ul className="divide-y divide-[#F0EDE6]">
                  {searchResults.map((prod) => {
                    const st = approvedStoreMap.get(prod.storeId);
                    return (
                      <li key={prod.id}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            onOpenProduct(prod);
                            setSearchFocused(false);
                          }}
                          className="flex w-full items-center gap-3 rounded-xl p-2 text-start transition-colors hover:bg-[#F3F1EA]"
                        >
                          <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-[#EFECE3]">
                            <MarketplaceArtwork
                              kind={prod.artworkKind}
                              imageUrl={prod.images[0]}
                              alt={prod.name}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display text-sm font-bold text-[#0E1E19]">
                              {prod.name}
                            </p>
                            <p className="truncate text-xs text-[#52615C]">
                              {st?.name} · {CATEGORY_LABELS[prod.category][lang]}
                            </p>
                          </div>
                          <div className="shrink-0 text-end">
                            <p className="font-display text-sm font-extrabold text-[#045643] tabular-nums">
                              {formatTnd(prod.price, lang)}
                            </p>
                            {prod.originalPrice && (
                              <p className="text-[11px] text-[#7B8782] line-through tabular-nums">
                                {formatTnd(prod.originalPrice, lang)}
                              </p>
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Language selector (FR primary / AR secondary) */}
        <button
          type="button"
          onClick={onToggleLang}
          className="flex h-10 shrink-0 items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
        >
          <Globe className="h-3.5 w-3.5 text-[#E6CF8E]" />
          <span>{lang === 'fr' ? 'AR' : 'FR'}</span>
        </button>

        {/* Notifications */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label={t.notifications}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C8102E] px-1 text-[10px] font-bold text-white tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div
              className={`absolute top-12 z-50 w-80 rounded-2xl border border-[#E5E2D9] bg-white p-3 text-[#0E1E19] shadow-2xl ${
                lang === 'ar' ? 'left-0' : 'right-0'
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#EEEBE3] pb-2">
                <span className="font-display text-sm font-bold">{t.notifications}</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-xs font-semibold text-[#045643] hover:underline"
                  >
                    {t.markAllRead}
                  </button>
                )}
              </div>
              {notifications.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#52615C]">{t.noNotifications}</p>
              ) : (
                <ul className="mt-2 max-h-64 space-y-1.5 overflow-y-auto">
                  {notifications.slice(0, 8).map((n) => (
                    <li key={n.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          if (n.targetRoute) onNavigate(n.targetRoute);
                        }}
                        className={`w-full rounded-xl p-2.5 text-start text-xs transition-colors hover:bg-[#F3F1EA] ${
                          n.read ? 'bg-white' : 'bg-[#EBF2F0]/60'
                        }`}
                      >
                        <p className="font-bold text-[#0E1E19]">
                          {lang === 'ar' ? n.titleAr : n.titleFr}
                        </p>
                        <p className="mt-0.5 text-[#52615C]">
                          {lang === 'ar' ? n.bodyAr : n.bodyFr}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Profile / Account */}
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          title={userDisplayName}
          className="hidden h-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:flex"
        >
          <User className="h-4 w-4 text-[#E6CF8E]" />
        </button>

        {/* Cart Button */}
        <button
          type="button"
          onClick={onOpenCart}
          className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#C9A24B] px-3 text-xs font-extrabold text-[#0E1E19] transition-colors hover:bg-[#DFBE6F]"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="tabular-nums">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
