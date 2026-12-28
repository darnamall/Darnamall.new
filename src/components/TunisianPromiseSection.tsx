import { Clock, MapPin, Truck } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../data/i18n';
import { formatPrice, FREE_SHIPPING_THRESHOLD, TUNISIA_GOVERNORATES } from '../data/tunisia';
import type { Language } from '../types/store';

interface TunisianPromiseSectionProps {
  lang: Language;
  currentCartSubtotal: number;
}

export function TunisianPromiseSection({
  lang,
  currentCartSubtotal,
}: TunisianPromiseSectionProps) {
  const t = UI_COPY[lang];
  const [selectedGovId, setSelectedGovId] = useState('sousse');

  const gov = TUNISIA_GOVERNORATES.find((g) => g.id === selectedGovId) ?? TUNISIA_GOVERNORATES[0];
  const fee = currentCartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : gov.shippingFee;

  return (
    <section className="bg-[#033F31] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-display text-xs font-semibold tracking-wider text-[#E6CF8E]">
              {t.promiseEyebrow}
            </p>
            <h2
              className="mt-3 font-display text-2xl font-extrabold leading-snug text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {t.promiseTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D4E3DE] md:text-base">
              {t.promiseSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-6 border-t border-white/15 pt-6 text-sm text-[#F5E8C2]">
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums">24</p>
                <p className="text-xs text-[#C6DCD5]">
                  {lang === 'ar' ? 'ولاية مشمولة بالتوصيل' : 'Gouvernorats couverts'}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums">199 {lang === 'ar' ? 'د.ت' : 'DT'}</p>
                <p className="text-xs text-[#C6DCD5]">
                  {lang === 'ar' ? 'التوصيل مجاني ابتداءً من' : 'Livraison offerte dès'}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums">24–72h</p>
                <p className="text-xs text-[#C6DCD5]">
                  {lang === 'ar' ? 'متوسط مدة التسليم' : 'Délai moyen de livraison'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#C9A24B]/30 bg-[#023126] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#E6CF8E]">
                <MapPin className="h-5 w-5" />
                <h3 className="font-display text-base font-bold">{t.calcTitle}</h3>
              </div>

              <div className="mt-5">
                <label htmlFor="dm-gov-calc" className="block text-xs font-medium text-[#C6DCD5]">
                  {t.calcGovLabel}
                </label>
                <select
                  id="dm-gov-calc"
                  value={selectedGovId}
                  onChange={(e) => setSelectedGovId(e.target.value)}
                  className="mt-2 h-11 w-full rounded-lg border border-white/20 bg-[#033F31] px-3.5 text-sm font-semibold text-white focus:border-[#E6CF8E]"
                >
                  {TUNISIA_GOVERNORATES.map((item) => (
                    <option key={item.id} value={item.id} className="bg-[#023126] text-white">
                      {lang === 'ar' ? item.nameAr : item.nameFr}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-xs text-[#C6DCD5]">
                    <Truck className="h-4 w-4 text-[#E6CF8E]" />
                    <span>{t.calcFeeLabel}</span>
                  </div>
                  <p className="mt-2 font-display text-xl font-extrabold text-white tabular-nums">
                    {fee === 0 ? t.free : formatPrice(fee, lang)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-xs text-[#C6DCD5]">
                    <Clock className="h-4 w-4 text-[#E6CF8E]" />
                    <span>{t.calcEtaLabel}</span>
                  </div>
                  <p className="mt-2 font-display text-xl font-extrabold text-[#F5E8C2]">
                    {lang === 'ar' ? gov.etaAr : gov.etaFr}
                  </p>
                </div>
              </div>

              {currentCartSubtotal > 0 && currentCartSubtotal < FREE_SHIPPING_THRESHOLD && (
                <p className="mt-4 text-xs text-[#D4E3DE] tabular-nums">
                  {t.calcOrderValue}: {formatPrice(currentCartSubtotal, lang)} ·{' '}
                  {t.freeShippingRemaining.replace(
                    '{amount}',
                    formatPrice(FREE_SHIPPING_THRESHOLD - currentCartSubtotal, lang)
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
