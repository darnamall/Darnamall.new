import { CheckCircle2, Package, Search, Truck } from 'lucide-react';
import { useState } from 'react';
import { ORDER_STATUS_LABELS, UI_COPY } from '../data/i18n';
import { formatPrice, getGovernorateById } from '../data/tunisia';
import type { Language, Order, OrderStatus } from '../types/store';

interface OrderTrackingViewProps {
  lang: Language;
  orders: Order[];
  initialSearchId?: string;
}

const STATUS_SEQUENCE: OrderStatus[] = ['confirmed', 'preparing', 'shipping', 'delivered'];

export function OrderTrackingView({
  lang,
  orders,
  initialSearchId = '',
}: OrderTrackingViewProps) {
  const t = UI_COPY[lang];
  const [query, setQuery] = useState(initialSearchId);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    initialSearchId || orders[0]?.id || ''
  );

  const normalized = query.trim().toUpperCase();
  const matchedOrder =
    orders.find((o) => o.id.toUpperCase() === selectedOrderId.toUpperCase()) ??
    orders[0] ??
    null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!normalized) return;
    const found = orders.find((o) => o.id.toUpperCase() === normalized);
    if (found) {
      setSelectedOrderId(found.id);
    } else {
      setSelectedOrderId(normalized);
    }
  };

  const activeIdx = matchedOrder ? STATUS_SEQUENCE.indexOf(matchedOrder.status) : 0;
  const searchNotFound =
    normalized.length > 0 &&
    !orders.some((o) => o.id.toUpperCase() === selectedOrderId.toUpperCase());

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-14">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold text-[#12201C]">
          {t.trackingTitle}
        </h1>
        <p className="mt-2 text-sm text-[#52615C] md:text-base">{t.trackingSubtitle}</p>
      </div>

      {/* Lookup form */}
      <form onSubmit={handleSearch} className="mt-6 flex max-w-xl gap-2.5">
        <div className="relative flex-1">
          <Search
            className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8782] ${
              lang === 'ar' ? 'right-3.5' : 'left-3.5'
            }`}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.trackingPlaceholder}
            className={`h-11 w-full rounded-lg border border-[#E5E2D9] bg-white text-sm tabular-nums focus:border-[#045643] ${
              lang === 'ar' ? 'pr-10 pl-3' : 'pl-10 pr-3'
            }`}
          />
        </div>
        <button
          type="submit"
          className="h-11 shrink-0 rounded-lg bg-[#045643] px-6 text-sm font-bold text-white hover:bg-[#02382B]"
        >
          {t.trackingBtn}
        </button>
      </form>

      {searchNotFound && (
        <p className="mt-3 text-sm font-medium text-[#C8102E]">
          {lang === 'ar'
            ? `لم نجد طلباً بهذا الرقم (${selectedOrderId}). جرّب DM-2041 أو أحد طلباتك أدناه.`
            : `Aucune commande trouvée pour ${selectedOrderId}. Essayez DM-2041.`}
        </p>
      )}

      {orders.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E5E2D9] bg-white p-10 text-center">
          <Package className="mx-auto h-10 w-10 text-[#045643]" />
          <h2 className="mt-4 font-display text-lg font-bold text-[#12201C]">{t.noOrdersTitle}</h2>
          <p className="mt-1.5 text-sm text-[#52615C]">{t.noOrdersSub}</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Active order timeline */}
          <div className="lg:col-span-8">
            {matchedOrder && (
              <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EEEBE3] pb-5">
                  <div>
                    <p className="text-xs text-[#52615C]">{t.orderNumber}</p>
                    <h2 className="font-display text-2xl font-extrabold text-[#045643] tabular-nums">
                      {matchedOrder.id}
                    </h2>
                  </div>
                  <div className="text-end">
                    <p className="text-xs text-[#52615C]">
                      {new Date(matchedOrder.createdAt).toLocaleDateString(
                        lang === 'ar' ? 'ar-TN' : 'fr-TN',
                        { year: 'numeric', month: 'short', day: 'numeric' }
                      )}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#12201C]">
                      {ORDER_STATUS_LABELS[matchedOrder.status][lang]}
                    </p>
                  </div>
                </div>

                {/* 4-step progress tracker */}
                <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {STATUS_SEQUENCE.map((step, idx) => {
                    const done = idx <= activeIdx;
                    const Icon = step === 'shipping' ? Truck : step === 'delivered' ? CheckCircle2 : Package;
                    return (
                      <div key={step} className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                              done
                                ? 'border-[#045643] bg-[#045643] text-white'
                                : 'border-[#E5E2D9] bg-[#FAF9F6] text-[#8D9894]'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div
                            className={`hidden h-0.5 flex-1 sm:block ${
                              idx < STATUS_SEQUENCE.length - 1
                                ? idx < activeIdx
                                  ? 'bg-[#045643]'
                                  : 'bg-[#E5E2D9]'
                                : 'bg-transparent'
                            }`}
                          />
                        </div>
                        <p
                          className={`text-xs font-semibold ${
                            done ? 'text-[#12201C]' : 'text-[#8D9894]'
                          }`}
                        >
                          {ORDER_STATUS_LABELS[step][lang]}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Items & address */}
                <div className="mt-8 border-t border-[#EEEBE3] pt-5">
                  <ul className="divide-y divide-[#F3F0EA] text-sm">
                    {matchedOrder.items.map((item, i) => (
                      <li key={`${item.productId}-${i}`} className="flex justify-between py-2.5">
                        <div>
                          <p className="font-semibold text-[#12201C]">
                            {lang === 'ar' ? item.nameAr : item.nameFr}
                          </p>
                          <p className="text-xs text-[#52615C]">
                            {lang === 'ar' ? item.variantLabelAr : item.variantLabelFr} · ×{item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold tabular-nums">
                          {formatPrice(item.unitPrice * item.quantity, lang)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-[#EEEBE3] pt-4 text-sm">
                    <div className="text-xs leading-relaxed text-[#52615C]">
                      <p className="font-semibold text-[#12201C]">{matchedOrder.customerName}</p>
                      <p>
                        {lang === 'ar'
                          ? getGovernorateById(matchedOrder.governorateId).nameAr
                          : getGovernorateById(matchedOrder.governorateId).nameFr}{' '}
                        — {matchedOrder.city}
                      </p>
                      <p>{matchedOrder.address}</p>
                    </div>
                    <div className="text-end">
                      <p className="text-xs text-[#52615C]">{t.total}</p>
                      <p className="font-display text-xl font-extrabold text-[#045643] tabular-nums">
                        {formatPrice(matchedOrder.total, lang)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Saved orders list */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold text-[#12201C]">{t.recentOrders}</h3>
            <div className="mt-3 space-y-2.5">
              {orders.map((order) => {
                const selected = matchedOrder?.id === order.id;
                return (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => {
                      setSelectedOrderId(order.id);
                      setQuery(order.id);
                    }}
                    className={`w-full rounded-xl border p-4 text-start transition-colors ${
                      selected
                        ? 'border-[#045643] bg-[#EBF2F0]/60'
                        : 'border-[#E5E2D9] bg-white hover:border-[#045643]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-[#045643] tabular-nums">
                        {order.id}
                      </span>
                      <span className="text-xs font-medium text-[#52615C]">
                        {ORDER_STATUS_LABELS[order.status][lang]}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#52615C]">
                      {order.customerName} · {formatPrice(order.total, lang)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
