import { Download, WifiOff } from 'lucide-react';
import { useState } from 'react';
import { I18N } from '../data/translations';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import type { Lang } from '../types/marketplace';

export function PWAInstallButton({ lang }: { lang: Lang }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const t = I18N[lang];

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-[#C9A24B] px-3.5 py-1.5 text-xs font-bold text-[#0E1E19] transition-colors hover:bg-[#DFBE6F]"
      >
        <Download className="h-3.5 w-3.5" />
        <span>{t.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(true)}
          className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#C9A24B]/50 px-3.5 py-1.5 text-xs font-bold text-[#045643] hover:bg-[#EBF2F0]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{t.installApp}</span>
        </button>
        {showGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-[#0E1E19] shadow-2xl">
              <h3 className="font-display text-lg font-bold">
                {lang === 'ar' ? 'تثبيت على iPhone / iPad' : 'Installer sur iPhone / iPad'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52615C]">
                {lang === 'ar'
                  ? '1. اضغط على زر المشاركة في Safari.\n2. اختر إضافة إلى الشاشة الرئيسية.'
                  : '1. Appuyez sur Partager dans Safari.\n2. Choisissez Sur l’écran d’accueil.'}
              </p>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-4 w-full rounded-lg bg-[#045643] py-2.5 text-sm font-bold text-white"
              >
                OK
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineBanner({ lang }: { lang: Lang }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;
  return (
    <div className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#B45309] px-4 py-2 text-xs font-bold text-white shadow-lg">
      <WifiOff className="h-3.5 w-3.5" />
      <span>{I18N[lang].offlineBanner}</span>
    </div>
  );
}
