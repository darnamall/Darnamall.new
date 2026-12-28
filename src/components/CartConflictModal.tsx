import { AlertTriangle } from 'lucide-react';
import { I18N } from '../data/translations';
import type { Lang } from '../types/marketplace';

interface CartConflictModalProps {
  lang: Lang;
  currentStoreName: string;
  incomingStoreName: string;
  onFinishCurrent: () => void;
  onClearAndSwitch: () => void;
  onCancel: () => void;
}

export function CartConflictModal({
  lang,
  currentStoreName,
  incomingStoreName,
  onFinishCurrent,
  onClearAndSwitch,
  onCancel,
}: CartConflictModalProps) {
  const t = I18N[lang];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#021A14]/65 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-[#E5E2D9] bg-white p-6 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF1DA] text-[#A36D00]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-extrabold text-[#0E1E19]">
          {t.singleStoreTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#52615C]">{t.singleStoreDesc}</p>
        <p className="mt-3 rounded-lg bg-[#F4F2EC] p-3 text-xs font-semibold text-[#0E1E19]">
          {currentStoreName} → {incomingStoreName}
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={onFinishCurrent}
            className="h-11 rounded-xl bg-[#045643] text-sm font-bold text-white hover:bg-[#02382B]"
          >
            {t.finishCurrentCart}
          </button>
          <button
            type="button"
            onClick={onClearAndSwitch}
            className="h-11 rounded-xl border border-[#C8102E]/40 bg-[#C8102E]/5 text-sm font-bold text-[#C8102E] hover:bg-[#C8102E]/10"
          >
            {t.clearAndSwitch}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="h-10 rounded-xl text-xs font-semibold text-[#52615C] hover:bg-[#F2F0EA]"
          >
            {t.cancel}
          </button>
        </div>
      </div>
    </div>
  );
}
