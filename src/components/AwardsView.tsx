import { Award, Crown, Star } from 'lucide-react';
import type {
  AwardWinnerRecord,
  Lang,
  ProductEntity,
  StoreEntity,
} from '../types/marketplace';

interface AwardsViewProps {
  lang: Lang;
  stores: StoreEntity[];
  products: ProductEntity[];
  awardsHistory: AwardWinnerRecord[];
  onOpenStore: (storeId: string) => void;
}

export function AwardsView({
  lang,
  stores,
  products,
  awardsHistory,
  onOpenStore,
}: AwardsViewProps) {
  const approvedStores = stores.filter((s) => s.status === 'approved');

  // Weekly ranking formula: ratings + product count + orders + delivery speed
  const ranked = approvedStores
    .map((store) => {
      const prodCount = products.filter((p) => p.storeId === store.id).length;
      const speedScore = Math.max(0, 30 - store.avgFulfillmentHours);
      const score = Math.round(
        store.rating * 12 + Math.min(20, prodCount * 2.5) + Math.min(25, store.ordersCount / 14) + speedScore * 0.6
      );
      return { store, prodCount, score };
    })
    .sort((a, b) => b.score - a.score);

  const leader = ranked[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-[#C9A24B]/45 bg-gradient-to-br from-[#022B21] via-[#045643] to-[#023528] p-7 text-white sm:p-10">
        <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F2DF9F]">
          <Crown className="h-4 w-4" />
          DARNA AWARDS · {lang === 'ar' ? 'تتجدد كل يوم إثنين' : 'Activés chaque lundi'}
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold">
          {lang === 'ar' ? 'جوائز دارنا الأسبوعية لأفضل متجر' : 'Classement hebdomadaire des boutiques'}
        </h1>
        {leader && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C9A24B]/40 bg-[#02231B]/90 p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C9A24B] text-[#0E1E19]">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#F2DF9F]">
                  {lang === 'ar' ? 'المتجر المتصدر حالياً' : 'Lauréat en tête cette semaine'}
                </p>
                <p className="font-display text-xl font-extrabold">{leader.store.name}</p>
                <p className="text-xs text-[#CBE0D9] tabular-nums">
                  {leader.score} pts · {leader.store.rating.toFixed(1)}★ · {leader.store.ordersCount}{' '}
                  {lang === 'ar' ? 'طلب' : 'commandes'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenStore(leader.store.id)}
              className="rounded-xl bg-[#C9A24B] px-5 py-2.5 text-xs font-extrabold text-[#0E1E19] hover:bg-[#DFBE6F]"
            >
              {lang === 'ar' ? 'زيارة المتجر' : 'Visiter la boutique'}
            </button>
          </div>
        )}
      </div>

      {/* Live ranking table */}
      <div className="mt-8 rounded-2xl border border-[#E5E2D9] bg-white p-6">
        <h2 className="font-display text-lg font-extrabold text-[#0E1E19]">
          {lang === 'ar' ? 'الترتيب الأسبوعي المباشر' : 'Classement de la semaine'}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E5E2D9] text-start text-xs text-[#52615C]">
                <th className="pb-3 text-start">#</th>
                <th className="pb-3 text-start">{lang === 'ar' ? 'المتجر' : 'Boutique'}</th>
                <th className="pb-3 text-start">{lang === 'ar' ? 'التقييم' : 'Note'}</th>
                <th className="pb-3 text-start">{lang === 'ar' ? 'المنتجات' : 'Produits'}</th>
                <th className="pb-3 text-start">{lang === 'ar' ? 'الطلبات' : 'Commandes'}</th>
                <th className="pb-3 text-start">{lang === 'ar' ? 'النقاط' : 'Score'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE6]">
              {ranked.map((row, idx) => (
                <tr key={row.store.id} className="hover:bg-[#FAF9F6]">
                  <td className="py-3 font-display font-extrabold text-[#C9A24B] tabular-nums">{idx + 1}</td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() => onOpenStore(row.store.id)}
                      className="font-bold text-[#0E1E19] hover:text-[#045643]"
                    >
                      {row.store.name}
                    </button>
                  </td>
                  <td className="py-3 tabular-nums">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Star className="h-3.5 w-3.5 fill-[#C9A24B] text-[#C9A24B]" />
                      {row.store.rating.toFixed(1)}
                    </span>
                  </td>
                  <td className="py-3 tabular-nums">{row.prodCount}</td>
                  <td className="py-3 tabular-nums">{row.store.ordersCount}</td>
                  <td className="py-3 font-display font-extrabold text-[#045643] tabular-nums">{row.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Previous winners */}
      <h2 className="mt-8 font-display text-lg font-extrabold text-[#0E1E19]">
        {lang === 'ar' ? 'الفائزون السابقون' : 'Historique des lauréats'}
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {awardsHistory.map((w) => (
          <div key={w.weekId} className="rounded-2xl border border-[#E5E2D9] bg-white p-5">
            <p className="text-xs font-bold text-[#C9A24B]">{w.weekId} · {w.mondayDate}</p>
            <p className="mt-1 font-display text-base font-extrabold text-[#0E1E19]">{w.storeName}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#52615C]">
              {lang === 'ar' ? w.highlightAr : w.highlightFr}
            </p>
            <p className="mt-3 text-xs font-bold text-[#045643] tabular-nums">
              {w.score} pts · {w.rating.toFixed(1)}★
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
