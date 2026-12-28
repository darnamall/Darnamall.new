import { Globe, Mail, Shield } from 'lucide-react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import { I18N } from '../data/translations';
import type { AppRoute, Lang, LegalTab } from '../types/marketplace';
import { PWAInstallButton } from './PWAInstallButton';

interface SiteFooterProps {
  lang: Lang;
  isAdmin: boolean;
  onToggleLang: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function SiteFooter({
  lang,
  isAdmin,
  onToggleLang,
  onNavigate,
  onOpenLegal,
}: SiteFooterProps) {
  const t = I18N[lang];
  return (
    <footer className="mt-10 border-t border-[#E5E2D9] bg-[#022B21] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={DARNA_CONFIG.LOGO_PATH}
                alt="DARNA MALL"
                className="h-10 w-10 rounded-full object-cover ring-1 ring-[#C9A24B]"
              />
              <div>
                <p className="font-display text-base font-extrabold">{DARNA_CONFIG.APP_NAME}</p>
                <p className="text-[11px] text-[#F2DF9F]">{DARNA_CONFIG.SLOGAN}</p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#C2D8D0]">
              {lang === 'ar'
                ? 'المول الرقمي التونسي الأول للمتاجر المنزلية، الحرفيين، والحلويات.'
                : 'Le centre commercial digital tunisien des boutiques, artisans et traiteurs.'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/25 px-3 text-xs font-bold hover:bg-white/10"
              >
                <Globe className="h-3.5 w-3.5 text-[#F2DF9F]" />
                {lang === 'fr' ? 'العربية' : 'Français'}
              </button>
              <PWAInstallButton lang={lang} />
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#F2DF9F]">Marketplace</h3>
            <ul className="mt-3 space-y-2 text-xs text-[#CBE0D9]">
              <li><button type="button" onClick={() => onNavigate('express')} className="hover:text-white">DARNA EXPRESS</button></li>
              <li><button type="button" onClick={() => onNavigate('live')} className="hover:text-white">DARNA LIVE</button></li>
              <li><button type="button" onClick={() => onNavigate('awards')} className="hover:text-white">DARNA AWARDS</button></li>
              <li><button type="button" onClick={() => onNavigate('loyalty')} className="hover:text-white">DARNA FIDÉLITÉ</button></li>
              <li><button type="button" onClick={() => onNavigate('seller')} className="hover:text-white">{t.sellerDashboard}</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#F2DF9F]">Informations</h3>
            <ul className="mt-3 space-y-2 text-xs text-[#CBE0D9]">
              <li><button type="button" onClick={() => onOpenLegal('about')} className="hover:text-white">{t.footerAbout}</button></li>
              <li><button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-white">{t.footerPrivacy}</button></li>
              <li><button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-white">{t.footerTerms}</button></li>
              <li><button type="button" onClick={() => onOpenLegal('contact')} className="hover:text-white">{t.footerContact}</button></li>
              <li><button type="button" onClick={() => onOpenLegal('support')} className="hover:text-white">{t.footerSupport}</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#F2DF9F]">Contact & Paiements</h3>
            <p className="mt-3 flex items-center gap-2 text-xs text-[#CBE0D9]">
              <Mail className="h-3.5 w-3.5 text-[#F2DF9F]" /> {DARNA_CONFIG.CONTACT_EMAIL}
            </p>
            <p className="mt-2 text-xs text-[#CBE0D9] tabular-nums">
              Flouci : <strong className="text-white">{DARNA_CONFIG.FLOUCI_NUMBER}</strong>
            </p>
            <p className="mt-1 text-xs text-[#CBE0D9] tabular-nums">
              D17 : <strong className="text-white">{DARNA_CONFIG.D17_NUMBER}</strong>
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#C9A24B] px-3 py-1.5 text-xs font-extrabold text-[#0E1E19]"
              >
                <Shield className="h-3.5 w-3.5" /> DARNA ADMIN HQ
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-center text-[11px] text-[#9AB8AE]">
          © {new Date().getFullYear()} DARNA MALL — دارنا مول · {DARNA_CONFIG.SLOGAN}
        </div>
      </div>
    </footer>
  );
}
