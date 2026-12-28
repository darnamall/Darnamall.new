import { ImagePlus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_LABELS, ORDER_STATUS_LABELS, UI_COPY } from '../data/i18n';
import { formatPrice, getGovernorateById } from '../data/tunisia';
import type { CategoryId, Language, Order, OrderStatus, Product } from '../types/store';

interface SellerHubViewProps {
  lang: Language;
  products: Product[];
  orders: Order[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const SELLABLE_CATEGORIES: Exclude<CategoryId, 'all'>[] = [
  'electronics',
  'home',
  'kitchen',
  'beauty',
  'fashion',
];

export function SellerHubView({
  lang,
  products,
  orders,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
}: SellerHubViewProps) {
  const t = UI_COPY[lang];
  const [nameAr, setNameAr] = useState('');
  const [brandAr, setBrandAr] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('home');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [stock, setStock] = useState('12');
  const [descriptionAr, setDescriptionAr] = useState('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [savedMsg, setSavedMsg] = useState('');

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status !== 'delivered').length;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    const numericOrig = originalPrice ? Number(originalPrice) : undefined;
    const numericStock = Math.max(1, Number(stock) || 1);
    if (!nameAr.trim() || !numericPrice || numericPrice <= 0) return;

    const newProduct: Product = {
      id: `dm-usr-${Date.now()}`,
      sku: `DM-USR-${Math.floor(100 + Math.random() * 899)}`,
      category,
      brandAr: brandAr.trim() || 'دارنا مول',
      brandFr: brandAr.trim() || 'Darna Mall',
      nameAr: nameAr.trim(),
      nameFr: nameAr.trim(),
      shortAr: descriptionAr.trim() || 'منتج جديد مضاف من بوابة التاجر',
      shortFr: descriptionAr.trim() || 'Nouveau produit ajouté via l’espace marchand',
      descriptionAr: descriptionAr.trim() || 'منتج متوفر الآن على دارنا مول مع توصيل سريع لكل تونس.',
      descriptionFr: descriptionAr.trim() || 'Disponible sur Darna Mall avec livraison 24 gouvernorats.',
      price: numericPrice,
      originalPrice: numericOrig && numericOrig > numericPrice ? numericOrig : undefined,
      rating: 5.0,
      reviewsCount: 1,
      stock: numericStock,
      imageUrl: imageUrl || undefined,
      tagAr: 'جديد',
      tagFr: 'Nouveau',
      featured: true,
      createdAt: new Date().toISOString().slice(0, 10),
      variants: [{ id: 'default', labelAr: 'قياسي', labelFr: 'Standard', swatch: '#045643' }],
      specs: [
        { labelAr: 'التوفر', labelFr: 'Stock', valueAr: `${numericStock} قطعة`, valueFr: `${numericStock} unités` },
        { labelAr: 'التوصيل', labelFr: 'Livraison', valueAr: '24 ولاية', valueFr: '24 gouvernorats' },
      ],
      reviews: [],
    };

    onAddProduct(newProduct);
    setNameAr('');
    setBrandAr('');
    setPrice('');
    setOriginalPrice('');
    setStock('12');
    setDescriptionAr('');
    setImageUrl('');
    setSavedMsg(
      lang === 'ar'
        ? 'تمت إضافة المنتج بنجاح ويظهر الآن في المتجر!'
        : 'Produit publié avec succès dans la boutique !'
    );
    window.setTimeout(() => setSavedMsg(''), 3500);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold text-[#12201C]">{t.sellerTitle}</h1>
        <p className="mt-2 text-sm text-[#52615C] md:text-base">{t.sellerSubtitle}</p>
      </div>

      {/* KPIs */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E5E2D9] bg-white p-5">
          <p className="text-xs text-[#52615C]">{t.sellerMetricProducts}</p>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#12201C] tabular-nums">
            {products.length}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5E2D9] bg-white p-5">
          <p className="text-xs text-[#52615C]">{t.sellerMetricOrders}</p>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#12201C] tabular-nums">
            {orders.length}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5E2D9] bg-white p-5">
          <p className="text-xs text-[#52615C]">{t.sellerMetricRevenue}</p>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#045643] tabular-nums">
            {formatPrice(totalRevenue, lang)}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5E2D9] bg-white p-5">
          <p className="text-xs text-[#52615C]">{t.sellerMetricPending}</p>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#C9A24B] tabular-nums">
            {pendingOrders}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Add product form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E5E2D9] bg-white p-6 sm:p-7 lg:col-span-5"
        >
          <h2 className="font-display text-lg font-bold text-[#12201C]">{t.sellerAddProduct}</h2>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#12201C]">
                {lang === 'ar' ? 'اسم المنتج *' : 'Nom du produit *'}
              </label>
              <input
                type="text"
                required
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                placeholder={lang === 'ar' ? 'مثال: خلاط عصير ذكي محمول' : 'Ex : Blender portable'}
                className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#045643] focus:bg-white"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#12201C]">
                  {lang === 'ar' ? 'الماركة / المتجر' : 'Marque'}
                </label>
                <input
                  type="text"
                  value={brandAr}
                  onChange={(e) => setBrandAr(e.target.value)}
                  placeholder="Darna Mall"
                  className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] px-3 text-sm focus:border-[#045643] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#12201C]">
                  {lang === 'ar' ? 'القسم' : 'Catégorie'}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Exclude<CategoryId, 'all'>)}
                  className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] px-3 text-sm focus:border-[#045643]"
                >
                  {SELLABLE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {CATEGORY_LABELS[cat][lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#12201C]">
                  {lang === 'ar' ? 'السعر (د.ت) *' : 'Prix (DT) *'}
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="149"
                  className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] px-3 text-sm tabular-nums focus:border-[#045643] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#12201C]">
                  {lang === 'ar' ? 'السعر القديم' : 'Ancien prix'}
                </label>
                <input
                  type="number"
                  min={1}
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  placeholder="189"
                  className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] px-3 text-sm tabular-nums focus:border-[#045643] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#12201C]">
                  {lang === 'ar' ? 'الكمية' : 'Stock'}
                </label>
                <input
                  type="number"
                  min={1}
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] px-3 text-sm tabular-nums focus:border-[#045643] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#12201C]">
                {lang === 'ar' ? 'وصف مختصر' : 'Description'}
              </label>
              <textarea
                rows={2}
                value={descriptionAr}
                onChange={(e) => setDescriptionAr(e.target.value)}
                className="w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] p-3 text-sm focus:border-[#045643] focus:bg-white"
              />
            </div>

            <div>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#C9C4B8] bg-[#FAF9F6] px-4 py-3 text-xs font-semibold text-[#52615C] transition-colors hover:border-[#045643] hover:text-[#045643]">
                <ImagePlus className="h-4 w-4" />
                <span>
                  {imageUrl
                    ? lang === 'ar'
                      ? 'تم اختيار الصورة — اضغط للتغيير'
                      : 'Image sélectionnée — changer'
                    : lang === 'ar'
                    ? 'ارفع صورة حقيقية للمنتج (اختياري)'
                    : 'Importer une photo (optionnel)'}
                </span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>

            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#045643] text-sm font-bold text-white hover:bg-[#02382B]"
            >
              <Plus className="h-4 w-4" />
              <span>{lang === 'ar' ? 'نشر في دارنا مول' : 'Publier sur Darna Mall'}</span>
            </button>

            {savedMsg && <p className="text-center text-xs font-semibold text-[#045643]">{savedMsg}</p>}
          </div>
        </form>

        {/* Order management & merchant custom products */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#12201C]">{t.sellerOrders}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E5E2D9] text-start text-xs text-[#52615C]">
                    <th className="pb-2.5 text-start font-semibold">{t.orderNumber}</th>
                    <th className="pb-2.5 text-start font-semibold">{t.fullName}</th>
                    <th className="pb-2.5 text-start font-semibold">{t.governorate}</th>
                    <th className="pb-2.5 text-start font-semibold">{t.total}</th>
                    <th className="pb-2.5 text-start font-semibold">{lang === 'ar' ? 'الحالة' : 'Statut'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE6]">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="py-3 font-display font-bold text-[#045643] tabular-nums whitespace-nowrap">
                        {order.id}
                      </td>
                      <td className="py-3 text-[#12201C] whitespace-nowrap">{order.customerName}</td>
                      <td className="py-3 text-[#52615C] whitespace-nowrap">
                        {lang === 'ar'
                          ? getGovernorateById(order.governorateId).nameAr
                          : getGovernorateById(order.governorateId).nameFr}
                      </td>
                      <td className="py-3 font-semibold tabular-nums whitespace-nowrap">
                        {formatPrice(order.total, lang)}
                      </td>
                      <td className="py-3">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="h-9 rounded-md border border-[#E5E2D9] bg-[#FAF9F6] px-2 text-xs font-medium text-[#12201C]"
                        >
                          {(['confirmed', 'preparing', 'shipping', 'delivered'] as OrderStatus[]).map(
                            (st) => (
                              <option key={st} value={st}>
                                {ORDER_STATUS_LABELS[st][lang]}
                              </option>
                            )
                          )}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Merchant-added products list */}
          {products.some((p) => p.id.startsWith('dm-usr-')) && (
            <div className="rounded-2xl border border-[#E5E2D9] bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#12201C]">
                {lang === 'ar' ? 'منتجاتك المضافة' : 'Vos produits ajoutés'}
              </h3>
              <ul className="mt-3 divide-y divide-[#F0EDE6] text-sm">
                {products
                  .filter((p) => p.id.startsWith('dm-usr-'))
                  .map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#12201C]">{p.nameAr}</p>
                        <p className="text-xs text-[#52615C] tabular-nums">
                          {CATEGORY_LABELS[p.category][lang]} · {formatPrice(p.price, lang)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteProduct(p.id)}
                        aria-label="حذف المنتج"
                        className="rounded-lg p-2 text-[#8D9894] hover:bg-[#C8102E]/10 hover:text-[#C8102E]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
