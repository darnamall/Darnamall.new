import {
  Handshake,
  ImagePlus,
  Megaphone,
  MessageCircle,
  Package,
  Settings,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import {
  CATEGORY_LABELS,
  formatTnd,
  ORDER_STATUS_LABELS,
} from '../data/translations';
import type {
  FeaturedPromoRequest,
  Lang,
  MarketplaceUser,
  NegotiationEntity,
  OrderEntity,
  OrderStatus,
  PaymentMethod,
  ProductCategory,
  ProductEntity,
  SocialPromoRequest,
  StoreEntity,
} from '../types/marketplace';

type SellerTab = 'orders' | 'products' | 'negotiations' | 'promos' | 'settings';

interface SellerDashboardViewProps {
  lang: Lang;
  user: MarketplaceUser;
  stores: StoreEntity[];
  products: ProductEntity[];
  orders: OrderEntity[];
  negotiations: NegotiationEntity[];
  featuredRequests: FeaturedPromoRequest[];
  socialRequests: SocialPromoRequest[];
  onAddProduct: (product: Omit<ProductEntity, 'id' | 'rating' | 'reviewsCount' | 'createdAt'>) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onRespondNegotiation: (negId: string, status: 'accepted' | 'rejected' | 'countered', counter?: number) => void;
  onSubmitFeatured: (req: Omit<FeaturedPromoRequest, 'id' | 'status' | 'createdAt'>) => void;
  onSubmitSocial: (req: Omit<SocialPromoRequest, 'id' | 'status' | 'createdAt'>) => void;
  onOpenChat: () => void;
}

export function SellerDashboardView({
  lang,
  user,
  stores,
  products,
  orders,
  negotiations,
  featuredRequests,
  socialRequests,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onRespondNegotiation,
  onSubmitFeatured,
  onSubmitSocial,
  onOpenChat,
}: SellerDashboardViewProps) {
  const [tab, setTab] = useState<SellerTab>('orders');
  const myStore = stores.find((s) => s.ownerId === user.uid) ?? stores[0];
  const storeProducts = products.filter((p) => p.storeId === myStore?.id);
  const storeOrders = orders.filter((o) => o.storeId === myStore?.id || orders.length <= 5);
  const revenue = storeOrders.reduce((s, o) => s + o.total, 0);

  // Add product form state
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState<ProductCategory>(myStore?.category ?? 'maison');
  const [price, setPrice] = useState('');
  const [origPrice, setOrigPrice] = useState('');
  const [stock, setStock] = useState('10');
  const [sizesStr, setSizesStr] = useState('');
  const [colorsStr, setColorsStr] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [materials, setMaterials] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isExpress, setIsExpress] = useState(false);

  // Paid promotion requests
  const [featProdId, setFeatProdId] = useState(storeProducts[0]?.id ?? '');
  const [featPkg, setFeatPkg] = useState<'1d' | '3d' | '7d'>('3d');
  const [featMethod, setFeatMethod] = useState<PaymentMethod>('flouci');
  const [featRef, setFeatRef] = useState('');

  const [socProdId, setSocProdId] = useState(storeProducts[0]?.id ?? '');
  const [socMedia, setSocMedia] = useState<'image' | 'video'>('image');
  const [socCaption, setSocCaption] = useState('');
  const [socRef, setSocRef] = useState('');

  const [feedback, setFeedback] = useState('');

  const handleMultiImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 4);
    files.forEach((f) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result as string].slice(0, 4));
        }
      };
      reader.readAsDataURL(f);
    });
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myStore || !name.trim() || Number(price) <= 0) return;
    onAddProduct({
      storeId: myStore.id,
      ownerId: user.uid,
      name: name.trim(),
      description: desc.trim() || name.trim(),
      category,
      price: Number(price),
      originalPrice: origPrice ? Number(origPrice) : undefined,
      promoType: origPrice && Number(origPrice) > Number(price) ? 'percentage' : 'none',
      stock: Math.max(1, Number(stock) || 1),
      available: true,
      images,
      artworkKind: category === 'traiteur' ? 'pastries' : category === 'mode' ? 'caftan' : category === 'artisanat' ? 'pottery' : 'espresso',
      sizes: sizesStr ? sizesStr.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
      colors: colorsStr ? colorsStr.split(',').map((c) => c.trim()).filter(Boolean) : undefined,
      isExpress,
      foodDetails:
        category === 'traiteur' && ingredients
          ? {
              ingredients,
              weight: 'Selon commande',
              servings: '4-6 personnes',
              prepTime: '3h',
              deliveryConditions: 'Emballage isotherme',
            }
          : undefined,
      handmadeDetails:
        category === 'artisanat' && materials
          ? { materials, customizable: true, prepTime: '48h' }
          : undefined,
    });
    setName('');
    setDesc('');
    setPrice('');
    setOrigPrice('');
    setImages([]);
    setFeedback(lang === 'ar' ? 'تمت إضافة المنتج!' : 'Produit ajouté !');
    window.setTimeout(() => setFeedback(''), 2500);
  };

  const handleFeaturedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = storeProducts.find((p) => p.id === featProdId) ?? storeProducts[0];
    const pkg = DARNA_CONFIG.FEATURED_PACKAGES.find((p) => p.id === featPkg)!;
    if (!prod || !myStore || !featRef.trim()) return;
    onSubmitFeatured({
      productId: prod.id,
      productName: prod.name,
      storeId: myStore.id,
      storeName: myStore.name,
      ownerId: user.uid,
      packageId: pkg.id,
      days: pkg.days,
      priceTnd: pkg.priceTnd,
      paymentMethod: featMethod,
      transactionRef: featRef.trim().toUpperCase(),
    });
    setFeatRef('');
    setFeedback(lang === 'ar' ? 'تم إرسال طلب الترويج!' : 'Demande de mise en avant envoyée !');
  };

  const handleSocialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = storeProducts.find((p) => p.id === socProdId) ?? storeProducts[0];
    const pkg = DARNA_CONFIG.SOCIAL_PROMO_PACKAGES.find((p) => p.id === socMedia)!;
    if (!prod || !myStore || !socRef.trim()) return;
    onSubmitSocial({
      productId: prod.id,
      productName: prod.name,
      storeId: myStore.id,
      storeName: myStore.name,
      ownerId: user.uid,
      platforms: ['facebook', 'instagram'],
      mediaType: socMedia,
      priceTnd: pkg.priceTnd,
      paymentMethod: 'flouci',
      transactionRef: socRef.trim().toUpperCase(),
      caption: socCaption.trim() || prod.name,
    });
    setSocRef('');
    setSocCaption('');
    setFeedback(lang === 'ar' ? 'تم إرسال طلب النشر على الصفحات الرسمية!' : 'Demande Facebook/Instagram envoyée !');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-[#C9A24B]">
            {lang === 'ar' ? 'لوحة إدارة البائع' : 'Tableau de bord vendeur'}
          </p>
          <h1 className="font-display text-2xl font-extrabold text-[#0E1E19] sm:text-3xl">
            {myStore?.name ?? 'DARNA MALL'}
          </h1>
        </div>
        <div className="flex gap-3 text-center">
          <div className="rounded-xl border border-[#E5E2D9] bg-white px-4 py-2">
            <p className="text-[11px] text-[#52615C]">{lang === 'ar' ? 'المنتجات' : 'Produits'}</p>
            <p className="font-display text-lg font-extrabold tabular-nums">{storeProducts.length}</p>
          </div>
          <div className="rounded-xl border border-[#E5E2D9] bg-white px-4 py-2">
            <p className="text-[11px] text-[#52615C]">{lang === 'ar' ? 'المبيعات' : 'Ventes'}</p>
            <p className="font-display text-lg font-extrabold text-[#045643] tabular-nums">
              {formatTnd(revenue, lang)}
            </p>
          </div>
        </div>
      </div>

      {feedback && (
        <p className="mt-4 rounded-xl bg-[#EBF2F0] px-4 py-2.5 text-xs font-bold text-[#045643]">
          {feedback}
        </p>
      )}

      {/* Desktop tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 rounded-xl bg-[#EFECE3] p-1">
        {(
          [
            { id: 'orders', labelFr: 'Commandes', labelAr: 'الطلبات', icon: ShoppingBag },
            { id: 'products', labelFr: 'Produits', labelAr: 'المنتجات', icon: Package },
            { id: 'negotiations', labelFr: 'Négociations', labelAr: 'المفاوضات', icon: Handshake },
            { id: 'promos', labelFr: 'Publicité & Réseaux', labelAr: 'الترويج والإشهار', icon: Megaphone },
            { id: 'settings', labelFr: 'Paramètres', labelAr: 'الإعدادات', icon: Settings },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                tab === item.id ? 'bg-white text-[#045643] shadow-xs' : 'text-[#52615C]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? item.labelAr : item.labelFr}</span>
            </button>
          );
        })}
      </div>

      {/* Orders tab */}
      {tab === 'orders' && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E5E2D9] bg-white p-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E5E2D9] text-start text-xs text-[#52615C]">
                <th className="pb-2.5 text-start">ID</th>
                <th className="pb-2.5 text-start">{lang === 'ar' ? 'الحريف' : 'Client'}</th>
                <th className="pb-2.5 text-start">{lang === 'ar' ? 'الدفع' : 'Paiement'}</th>
                <th className="pb-2.5 text-start">{lang === 'ar' ? 'المجموع' : 'Total'}</th>
                <th className="pb-2.5 text-start">{lang === 'ar' ? 'الحالة' : 'Statut'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE6]">
              {storeOrders.map((o) => (
                <tr key={o.id}>
                  <td className="py-3 font-display font-bold text-[#045643] tabular-nums">{o.id}</td>
                  <td className="py-3">{o.customerName}</td>
                  <td className="py-3 text-xs">
                    {o.paymentMethod.toUpperCase()} · {o.paymentStatus}
                  </td>
                  <td className="py-3 font-bold tabular-nums">{formatTnd(o.total, lang)}</td>
                  <td className="py-3">
                    <select
                      value={o.status}
                      onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as OrderStatus)}
                      className="h-8 rounded-md border border-[#E5E2D9] bg-[#FAF9F6] px-2 text-xs font-semibold"
                    >
                      {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((st) => (
                        <option key={st} value={st}>{ORDER_STATUS_LABELS[st][lang]}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Products CRUD tab */}
      {tab === 'products' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleCreateProduct} className="space-y-3 rounded-2xl border border-[#E5E2D9] bg-white p-5 lg:col-span-5">
            <h2 className="font-display text-base font-extrabold">{lang === 'ar' ? 'إضافة منتج' : 'Ajouter un produit'}</h2>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={lang === 'ar' ? 'اسم المنتج *' : 'Nom du produit *'} className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm" />
            <textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={lang === 'ar' ? 'الوصف' : 'Description'} className="w-full rounded-lg border border-[#E5E2D9] p-2.5 text-sm" />
            <select value={category} onChange={(e) => setCategory(e.target.value as ProductCategory)} className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm">
              {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((c) => (
                <option key={c} value={c}>{CATEGORY_LABELS[c][lang]}</option>
              ))}
            </select>
            <div className="grid grid-cols-3 gap-2">
              <input required type="number" min={1} value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Prix TND" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm tabular-nums" />
              <input type="number" min={1} value={origPrice} onChange={(e) => setOrigPrice(e.target.value)} placeholder="Ancien" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm tabular-nums" />
              <input type="number" min={1} value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Stock" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm tabular-nums" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input value={sizesStr} onChange={(e) => setSizesStr(e.target.value)} placeholder="Tailles (S,M,L)" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-xs" />
              <input value={colorsStr} onChange={(e) => setColorsStr(e.target.value)} placeholder="Couleurs" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-xs" />
            </div>
            {category === 'traiteur' && (
              <input value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="Ingrédients / المكونات" className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-xs" />
            )}
            {category === 'artisanat' && (
              <input value={materials} onChange={(e) => setMaterials(e.target.value)} placeholder="Matériaux / الخامات" className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-xs" />
            )}
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input type="checkbox" checked={isExpress} onChange={(e) => setIsExpress(e.target.checked)} />
              <span>DARNA EXPRESS</span>
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#C9C4B8] py-2.5 text-xs font-semibold text-[#52615C]">
              <ImagePlus className="h-4 w-4" />
              <span>{images.length > 0 ? `${images.length} photo(s)` : lang === 'ar' ? 'رفع صور' : 'Ajouter des images'}</span>
              <input type="file" multiple accept="image/*" onChange={handleMultiImage} className="hidden" />
            </label>
            <button type="submit" className="h-11 w-full rounded-xl bg-[#045643] text-sm font-bold text-white">
              {lang === 'ar' ? 'نشر المنتج' : 'Publier'}
            </button>
          </form>

          <div className="space-y-2.5 lg:col-span-7">
            {storeProducts.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E2D9] bg-white p-3.5">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[#0E1E19]">{p.name}</p>
                  <p className="text-xs text-[#52615C] tabular-nums">
                    {formatTnd(p.price, lang)} · Stock: {p.stock}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteProduct(p.id)}
                  className="rounded-lg p-2 text-[#8D9894] hover:bg-[#C8102E]/10 hover:text-[#C8102E]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Negotiations tab */}
      {tab === 'negotiations' && (
        <div className="mt-6 space-y-3">
          {negotiations.map((n) => (
            <div key={n.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5E2D9] bg-white p-5">
              <div>
                <p className="font-display text-sm font-extrabold">{n.productName}</p>
                <p className="text-xs text-[#52615C]">
                  {n.customerName} · {formatTnd(n.originalPrice, lang)} → <strong className="text-[#045643]">{formatTnd(n.proposedPrice, lang)}</strong> ({n.status})
                </p>
                <p className="mt-1 text-xs italic text-[#52615C]">"{n.message}"</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => onRespondNegotiation(n.id, 'accepted')} className="rounded-lg bg-[#045643] px-3 py-1.5 text-xs font-bold text-white">
                  {lang === 'ar' ? 'قبول' : 'Accepter'}
                </button>
                <button type="button" onClick={() => onRespondNegotiation(n.id, 'countered', Math.round((n.originalPrice + n.proposedPrice) / 2))} className="rounded-lg bg-[#C9A24B] px-3 py-1.5 text-xs font-bold text-[#0E1E19]">
                  {lang === 'ar' ? 'عرض مضاد' : 'Contre-offre'}
                </button>
                <button type="button" onClick={() => onRespondNegotiation(n.id, 'rejected')} className="rounded-lg border border-[#C8102E]/40 px-3 py-1.5 text-xs font-bold text-[#C8102E]">
                  {lang === 'ar' ? 'رفض' : 'Refuser'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Paid Featured Placements & Official Social Media Promotion */}
      {tab === 'promos' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Featured Placements: 1j=2TND / 3j=5TND / 7j=10TND */}
          <form onSubmit={handleFeaturedSubmit} className="space-y-3 rounded-2xl border border-[#E5E2D9] bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#045643]">
              <Sparkles className="h-4 w-4 text-[#C9A24B]" />
              <span>{lang === 'ar' ? 'تمييز منتج مدفوع' : 'Mise en avant payante'}</span>
            </h2>
            <p className="text-xs text-[#52615C]">
              Flouci / D17 : <strong className="tabular-nums">{DARNA_CONFIG.FLOUCI_NUMBER}</strong>
            </p>
            <select value={featProdId} onChange={(e) => setFeatProdId(e.target.value)} className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm">
              {storeProducts.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <div className="grid grid-cols-3 gap-2">
              {DARNA_CONFIG.FEATURED_PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setFeatPkg(pkg.id)}
                  className={`rounded-lg border py-2.5 text-xs font-bold ${
                    featPkg === pkg.id ? 'border-[#045643] bg-[#EBF2F0] text-[#045643]' : 'border-[#E5E2D9]'
                  }`}
                >
                  {lang === 'ar' ? pkg.labelAr : pkg.labelFr}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select value={featMethod} onChange={(e) => setFeatMethod(e.target.value as PaymentMethod)} className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm uppercase">
                <option value="flouci">Flouci ({DARNA_CONFIG.FLOUCI_NUMBER})</option>
                <option value="d17">D17 ({DARNA_CONFIG.D17_NUMBER})</option>
              </select>
              <input required value={featRef} onChange={(e) => setFeatRef(e.target.value)} placeholder="Réf. transaction" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm uppercase tabular-nums" />
            </div>
            <button type="submit" className="h-10 w-full rounded-xl bg-[#045643] text-xs font-bold text-white">
              {lang === 'ar' ? 'إرسال الطلب' : 'Soumettre la demande'}
            </button>
            <p className="text-[11px] text-[#52615C]">
              {featuredRequests.length} {lang === 'ar' ? 'طلبات مسجلة' : 'demandes enregistrées'}
            </p>
          </form>

          {/* Official Social Media Promotion: Image 5 TND / Video 10 TND */}
          <form onSubmit={handleSocialSubmit} className="space-y-3 rounded-2xl border border-[#E5E2D9] bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#045643]">
              <Megaphone className="h-4 w-4 text-[#C9A24B]" />
              <span>{lang === 'ar' ? 'إشهار على صفحات دارنا الرسمية' : 'Promo Facebook & Instagram'}</span>
            </h2>
            <p className="text-xs text-[#52615C]">
              Image : <strong>5 TND</strong> · Vidéo : <strong>10 TND</strong> · Flouci/D17 : <strong>{DARNA_CONFIG.FLOUCI_NUMBER}</strong>
            </p>
            <select value={socProdId} onChange={(e) => setSocProdId(e.target.value)} className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm">
              {storeProducts.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2">
              {DARNA_CONFIG.SOCIAL_PROMO_PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSocMedia(pkg.id)}
                  className={`rounded-lg border py-2.5 text-xs font-bold ${
                    socMedia === pkg.id ? 'border-[#045643] bg-[#EBF2F0] text-[#045643]' : 'border-[#E5E2D9]'
                  }`}
                >
                  {lang === 'ar' ? pkg.labelAr : pkg.labelFr}
                </button>
              ))}
            </div>
            <input value={socCaption} onChange={(e) => setSocCaption(e.target.value)} placeholder={lang === 'ar' ? 'نص المنشور المقترح' : 'Texte du post'} className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm" />
            <input required value={socRef} onChange={(e) => setSocRef(e.target.value)} placeholder="Réf. Flouci / D17" className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm uppercase tabular-nums" />
            <button type="submit" className="h-10 w-full rounded-xl bg-[#C9A24B] text-xs font-extrabold text-[#0E1E19]">
              {lang === 'ar' ? 'حجز النشر الرسمي' : 'Commander la promotion'}
            </button>
            <p className="text-[11px] text-[#52615C]">
              {socialRequests.length} {lang === 'ar' ? 'طلبات' : 'demandes'}
            </p>
          </form>
        </div>
      )}

      {/* Settings tab */}
      {tab === 'settings' && (
        <div className="mt-6 rounded-2xl border border-[#E5E2D9] bg-white p-6 text-sm">
          <h2 className="font-display text-base font-extrabold">{lang === 'ar' ? 'معلومات المتجر' : 'Informations de la boutique'}</h2>
          <p className="mt-2 text-[#52615C]">{myStore?.description}</p>
          <p className="mt-2 text-xs text-[#045643] font-semibold">
            {myStore?.deliveryInfo} · {myStore?.contactPhone}
          </p>
        </div>
      )}

      {/* Seller Dashboard Bottom Nav prioritizing Settings / Orders / Chat */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-[#E5E2D9] bg-white shadow-lg">
        <button
          type="button"
          onClick={() => setTab('settings')}
          className={`flex flex-1 flex-col items-center gap-0.5 text-[11px] font-bold ${
            tab === 'settings' ? 'text-[#045643]' : 'text-[#6B7773]'
          }`}
        >
          <Settings className="h-4 w-4" />
          <span>{lang === 'ar' ? 'الإعدادات' : 'Paramètres'}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('orders')}
          className={`flex flex-1 flex-col items-center gap-0.5 text-[11px] font-bold ${
            tab === 'orders' ? 'text-[#045643]' : 'text-[#6B7773]'
          }`}
        >
          <ShoppingBag className="h-4 w-4" />
          <span>{lang === 'ar' ? 'الطلبات' : 'Commandes'}</span>
        </button>
        <button
          type="button"
          onClick={onOpenChat}
          className="flex flex-1 flex-col items-center gap-0.5 text-[11px] font-bold text-[#6B7773] hover:text-[#045643]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{lang === 'ar' ? 'المحادثات' : 'Chat'}</span>
        </button>
      </nav>
    </div>
  );
}
