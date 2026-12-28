import { Check, Gift, History, Sparkles } from 'lucide-react';
import type {
  Lang,
  LoyaltyHistoryItem,
  LoyaltyReward,
} from '../types/marketplace';

interface LoyaltyViewProps {
  lang: Lang;
  points: number;
  rewards: LoyaltyReward[];
  history: LoyaltyHistoryItem[];
  appliedRewardId?: string;
  onSelectRewardForCart: (rewardId: string) => void;
}

export function LoyaltyView({
  lang,
  points,
  rewards,
  history,
  appliedRewardId,
  onSelectRewardForCart,
}: LoyaltyViewProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-[#C9A24B]/40 bg-gradient-to-br from-[#022B21] via-[#045643] to-[#02382B] p-7 text-white sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#F2DF9F]">
              <Sparkles className="h-4 w-4" />
              DARNA FIDÉLITÉ
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold">
              {lang === 'ar' ? 'نقاطك ومكافآتك الحصرية' : 'Votre solde & récompenses'}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#D4E6DF]">
              {lang === 'ar'
                ? 'اربح نقطة عن كل دينار يُصرف بعد تأكيد الدفع، واستبدل نقاطك مباشرة بقسائم خصم وتوصيل مجاني داخل السلة.'
                : 'Gagnez 1 point par TND validé. Sélectionnez une récompense ci-dessous pour l’appliquer directement dans votre panier.'}
            </p>
          </div>
          <div className="rounded-2xl border border-[#C9A24B]/50 bg-[#02231B] px-7 py-5 text-center">
            <p className="text-xs text-[#F2DF9F]">{lang === 'ar' ? 'رصيد النقاط' : 'Solde actuel'}</p>
            <p className="mt-1 font-display text-4xl font-extrabold text-white tabular-nums">{points}</p>
            <p className="text-[11px] text-[#CBE0D9]">PTS</p>
          </div>
        </div>
      </div>

      {/* Rewards catalog */}
      <h2 className="mt-10 font-display text-xl font-extrabold text-[#0E1E19]">
        {lang === 'ar' ? 'كتالوج المكافآت والهدايا' : 'Catalogue de récompenses'}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rewards.filter((r) => r.active).map((r) => {
          const canRedeem = points >= r.pointsCost;
          const isApplied = appliedRewardId === r.id;
          return (
            <div
              key={r.id}
              className="flex flex-col rounded-2xl border border-[#E5E2D9] bg-white p-5 shadow-xs"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF5E8] text-[#C9A24B]">
                <Gift className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-[#0E1E19]">
                {lang === 'ar' ? r.titleAr : r.titleFr}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#52615C]">
                {lang === 'ar' ? r.descriptionAr : r.descriptionFr}
              </p>
              <div className="mt-auto pt-4">
                <p className="mb-2 text-xs font-extrabold text-[#045643] tabular-nums">
                  {r.pointsCost} PTS · {r.code}
                </p>
                <button
                  type="button"
                  disabled={!canRedeem}
                  onClick={() => onSelectRewardForCart(r.id)}
                  className={`flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-bold transition-colors ${
                    isApplied
                      ? 'bg-[#C9A24B] text-[#0E1E19]'
                      : canRedeem
                      ? 'bg-[#045643] text-white hover:bg-[#02382B]'
                      : 'cursor-not-allowed bg-[#EFECE3] text-[#8D9894]'
                  }`}
                >
                  {isApplied && <Check className="h-3.5 w-3.5" />}
                  <span>
                    {isApplied
                      ? lang === 'ar'
                        ? 'مفعلة في السلة'
                        : 'Appliquée au panier'
                      : canRedeem
                      ? lang === 'ar'
                        ? 'استبدال وتطبيق'
                        : 'Appliquer au panier'
                      : lang === 'ar'
                      ? 'نقاط غير كافية'
                      : 'Points insuffisants'}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Points history */}
      <div className="mt-10 rounded-2xl border border-[#E5E2D9] bg-white p-6">
        <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-[#0E1E19]">
          <History className="h-4 w-4 text-[#045643]" />
          <span>{lang === 'ar' ? 'سجل النقاط' : 'Historique des points'}</span>
        </h3>
        <ul className="mt-4 divide-y divide-[#F0EDE6] text-sm">
          {history.map((h) => (
            <li key={h.id} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="font-semibold text-[#0E1E19]">{lang === 'ar' ? h.labelAr : h.labelFr}</p>
                <p className="text-xs text-[#6B7773]">
                  {new Date(h.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-TN' : 'fr-TN')}
                </p>
              </div>
              <span
                className={`font-display font-extrabold tabular-nums ${
                  h.pointsDelta >= 0 ? 'text-[#045643]' : 'text-[#C8102E]'
                }`}
              >
                {h.pointsDelta >= 0 ? '+' : ''}
                {h.pointsDelta} pts
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
