import type { CategoryId, Language, OrderStatus } from '../types/store';

export const CATEGORY_LABELS: Record<CategoryId, { ar: string; fr: string }> = {
  all: { ar: 'الكل', fr: 'Tout' },
  electronics: { ar: 'إلكترونيات وذكاء', fr: 'High-Tech' },
  home: { ar: 'المنزل والديكور', fr: 'Maison & Déco' },
  kitchen: { ar: 'المطبخ والأجهزة', fr: 'Cuisine' },
  beauty: { ar: 'العطور والجمال', fr: 'Beauté & Parfums' },
  fashion: { ar: 'الأزياء والإكسسوارات', fr: 'Mode & Accessoires' },
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, { ar: string; fr: string }> = {
  confirmed: { ar: 'تم التأكيد', fr: 'Confirmée' },
  preparing: { ar: 'قيد التحضير', fr: 'En préparation' },
  shipping: { ar: 'في الطريق إليك', fr: 'En livraison' },
  delivered: { ar: 'تم التسليم', fr: 'Livrée' },
};

export const UI_COPY: Record<
  Language,
  {
    brand: string;
    announcement: string;
    navHome: string;
    navShop: string;
    navWishlist: string;
    navTracking: string;
    navSeller: string;
    cartBtn: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCta: string;
    heroSecondary: string;
    trust1Title: string;
    trust1Sub: string;
    trust2Title: string;
    trust2Sub: string;
    trust3Title: string;
    trust3Sub: string;
    trust4Title: string;
    trust4Sub: string;
    catalogTitle: string;
    catalogSubtitle: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortRating: string;
    resultsCount: string;
    emptyCatalogTitle: string;
    emptyCatalogSub: string;
    resetFilters: string;
    addToCart: string;
    added: string;
    quickView: string;
    outOfStock: string;
    inStock: string;
    lowStock: string;
    orderNowCod: string;
    selectVariant: string;
    quantity: string;
    specifications: string;
    reviews: string;
    writeReview: string;
    yourName: string;
    yourCity: string;
    yourComment: string;
    submitReview: string;
    reviewAdded: string;
    cartTitle: string;
    cartEmptyTitle: string;
    cartEmptySub: string;
    continueShopping: string;
    freeShippingUnlocked: string;
    freeShippingRemaining: string;
    subtotal: string;
    shipping: string;
    free: string;
    discount: string;
    total: string;
    proceedCheckout: string;
    promoPlaceholder: string;
    applyPromo: string;
    promoApplied: string;
    promoInvalid: string;
    checkoutTitle: string;
    checkoutSubtitle: string;
    fullName: string;
    phone: string;
    phoneHint: string;
    governorate: string;
    city: string;
    address: string;
    notes: string;
    paymentMethod: string;
    codLabel: string;
    codSub: string;
    cardLabel: string;
    cardSub: string;
    confirmOrder: string;
    orderConfirmedTitle: string;
    orderConfirmedSub: string;
    orderNumber: string;
    trackThisOrder: string;
    backToStore: string;
    trackingTitle: string;
    trackingSubtitle: string;
    trackingPlaceholder: string;
    trackingBtn: string;
    noOrdersTitle: string;
    noOrdersSub: string;
    recentOrders: string;
    sellerTitle: string;
    sellerSubtitle: string;
    sellerAddProduct: string;
    sellerOrders: string;
    sellerMetricProducts: string;
    sellerMetricOrders: string;
    sellerMetricRevenue: string;
    sellerMetricPending: string;
    wishlistTitle: string;
    wishlistSubtitle: string;
    wishlistEmpty: string;
    promiseEyebrow: string;
    promiseTitle: string;
    promiseSubtitle: string;
    calcTitle: string;
    calcGovLabel: string;
    calcOrderValue: string;
    calcFeeLabel: string;
    calcEtaLabel: string;
    footerTagline: string;
    footerShop: string;
    footerService: string;
    footerContact: string;
    footerRights: string;
  }
> = {
  ar: {
    brand: 'دارنا مول',
    announcement: 'توصيل مجاني لكل الولايات التونسية للطلبات فوق 199 د.ت · كود خصم 10%: DARNA10',
    navHome: 'الرئيسية',
    navShop: 'المتجر',
    navWishlist: 'المفضلة',
    navTracking: 'تتبع طلبك',
    navSeller: 'البيع معنا',
    cartBtn: 'السلة',
    heroTitle: 'دارنا مول — أناقة التسوّق العصري في تونس',
    heroSubtitle:
      'تشكيلة مختارة بعناية من الإلكترونيات الذكية، مستلزمات الدار، أجهزة المطبخ، والعطور الفاخرة — مع توصيل سريع لكل 24 ولاية والدفع عند الاستلام.',
    heroCta: 'تصفّح المنتجات',
    heroSecondary: 'تتبع طلبك',
    trust1Title: '24 ولاية',
    trust1Sub: 'توصيل سريع حتى باب الدار',
    trust2Title: 'الدفع عند الاستلام',
    trust2Sub: 'عاين طلبك وادفع بكل أمان',
    trust3Title: 'إرجاع خلال 7 أيام',
    trust3Sub: 'استبدال مرن ومضمون',
    trust4Title: 'جودة مختارة',
    trust4Sub: 'منتجات أصلية ومفحوصة',
    catalogTitle: 'تشكيلة دارنا مول',
    catalogSubtitle: 'اختر القسم أو ابحث عن المنتج الذي تريده، كل الأسعار بالدينار التونسي شاملة الضريبة.',
    searchPlaceholder: 'ابحث عن منتج، ماركة أو قسم...',
    sortLabel: 'الترتيب',
    sortFeatured: 'المميزة',
    sortPriceAsc: 'السعر: الأقل أولاً',
    sortPriceDesc: 'السعر: الأعلى أولاً',
    sortRating: 'الأعلى تقييماً',
    resultsCount: 'منتج متوفر',
    emptyCatalogTitle: 'لم نجد منتجات مطابقة لبحثك',
    emptyCatalogSub: 'جرّب كلمات بحث أخرى أو اعرض كل الأقسام.',
    resetFilters: 'عرض جميع المنتجات',
    addToCart: 'أضف للسلة',
    added: 'تمت الإضافة',
    quickView: 'التفاصيل',
    outOfStock: 'نفدت الكمية',
    inStock: 'متوفر في المخزون',
    lowStock: 'كمية محدودة',
    orderNowCod: 'اطلب الآن (عند الاستلام)',
    selectVariant: 'اختر اللون / الإصدار',
    quantity: 'الكمية',
    specifications: 'المواصفات الأساسية',
    reviews: 'آراء الحرفاء',
    writeReview: 'أضف تقييمك',
    yourName: 'الاسم',
    yourCity: 'الولاية',
    yourComment: 'تجربتك مع المنتج',
    submitReview: 'نشر التقييم',
    reviewAdded: 'شكراً لك، تمت إضافة تقييمك بنجاح.',
    cartTitle: 'سلة التسوّق',
    cartEmptyTitle: 'سلتك فارغة حالياً',
    cartEmptySub: 'أضف منتجاتك المفضلة من دارنا مول واستمتع بالتوصيل السريع لكل تونس.',
    continueShopping: 'تصفّح المتجر',
    freeShippingUnlocked: 'مبروك! حصلت على توصيل مجاني لكل تونس.',
    freeShippingRemaining: 'أضف بقيمة {amount} للحصول على توصيل مجاني.',
    subtotal: 'المجموع الفرعي',
    shipping: 'التوصيل',
    free: 'مجاني',
    discount: 'الخصم',
    total: 'المجموع النهائي',
    proceedCheckout: 'إتمام الطلب',
    promoPlaceholder: 'كود الخصم (مثال: DARNA10)',
    applyPromo: 'تفعيل',
    promoApplied: 'تم تطبيق كود الخصم',
    promoInvalid: 'كود الخصم غير صحيح',
    checkoutTitle: 'تأكيد الطلب',
    checkoutSubtitle: 'أدخل بيانات التوصيل في تونس، ولا تدفع شيئاً قبل استلام طلبك.',
    fullName: 'الاسم واللقب',
    phone: 'رقم الهاتف',
    phoneHint: 'رقم تونسي مكوّن من 8 أرقام (مثال: 55123456)',
    governorate: 'الولاية',
    city: 'المعتمدية / المدينة',
    address: 'العنوان بالتفصيل',
    notes: 'ملاحظات للمندوب (اختياري)',
    paymentMethod: 'طريقة الدفع',
    codLabel: 'الدفع عند الاستلام',
    codSub: 'ادفع نقداً عند وصول الطلب لباب دارك',
    cardLabel: 'بطاقة بنكية / e-Dinar',
    cardSub: 'حجز الطلب والدفع الإلكتروني عند التأكيد الهاتفي',
    confirmOrder: 'تأكيد وإرسال الطلب',
    orderConfirmedTitle: 'تم تأكيد طلبك بنجاح',
    orderConfirmedSub: 'سيتواصل معك فريق دارنا مول هاتفياً لتأكيد موعد التوصيل خلال ساعات.',
    orderNumber: 'رقم الطلب',
    trackThisOrder: 'تتبع حالة الطلب',
    backToStore: 'العودة للمتجر',
    trackingTitle: 'تتبع طلبك',
    trackingSubtitle: 'أدخل رقم الطلب للاطلاع على حالته، أو تصفّح طلباتك المحفوظة مباشرة.',
    trackingPlaceholder: 'أدخل رقم الطلب (مثال: DM-2041)',
    trackingBtn: 'بحث',
    noOrdersTitle: 'لا توجد طلبات مسجلة بعد',
    noOrdersSub: 'عند إتمام أول طلب من دارنا مول سيظهر هنا مباشرة لمتابعة التوصيل خطوة بخطوة.',
    recentOrders: 'طلباتك الأخيرة',
    sellerTitle: 'بوابة التاجر — البيع معنا',
    sellerSubtitle: 'أضف منتجاتك الجديدة مباشرة إلى واجهة دارنا مول وتابع حالة الطلبات الواردة.',
    sellerAddProduct: 'إضافة منتج جديد',
    sellerOrders: 'إدارة الطلبات',
    sellerMetricProducts: 'المنتجات المعروضة',
    sellerMetricOrders: 'إجمالي الطلبات',
    sellerMetricRevenue: 'المبيعات المقدّرة',
    sellerMetricPending: 'طلبات قيد المتابعة',
    wishlistTitle: 'قائمة المفضلة',
    wishlistSubtitle: 'المنتجات التي حفظتها للرجوع إليها لاحقاً.',
    wishlistEmpty: 'لم تحفظ أي منتج في المفضلة بعد.',
    promiseEyebrow: 'التغطية الوطنية',
    promiseTitle: 'نصل إلى كل دار في تونس بنفس العناية',
    promiseSubtitle: 'اختر ولايتك لمعرفة كلفة التوصيل والوقت التقريبي لوصول طلبك، مع توصيل مجاني ابتداءً من 199 د.ت.',
    calcTitle: 'حاسبة التوصيل حسب الولاية',
    calcGovLabel: 'اختر الولاية',
    calcOrderValue: 'قيمة السلة الحالية',
    calcFeeLabel: 'معلوم التوصيل',
    calcEtaLabel: 'مدة التوصيل المتوقعة',
    footerTagline: 'وجهتك التونسية للتسوّق الموثوق والأنيق — من دارنا لدارك.',
    footerShop: 'الأقسام',
    footerService: 'خدمة الحرفاء',
    footerContact: 'تواصل معنا',
    footerRights: 'جميع الحقوق محفوظة لدارنا مول تونس',
  },
  fr: {
    brand: 'Darna Mall',
    announcement: 'Livraison gratuite dans les 24 gouvernorats dès 199 DT · Code -10% : DARNA10',
    navHome: 'Accueil',
    navShop: 'Boutique',
    navWishlist: 'Favoris',
    navTracking: 'Suivi',
    navSeller: 'Vendre',
    cartBtn: 'Panier',
    heroTitle: 'Darna Mall — Le shopping tunisien repensé',
    heroSubtitle:
      'Une sélection soignée de high-tech, maison, cuisine, parfums et mode avec livraison rapide dans les 24 gouvernorats et paiement à la livraison.',
    heroCta: 'Découvrir le catalogue',
    heroSecondary: 'Suivre ma commande',
    trust1Title: '24 Gouvernorats',
    trust1Sub: 'Livraison rapide à domicile',
    trust2Title: 'Paiement à la livraison',
    trust2Sub: 'Vérifiez votre colis avant de payer',
    trust3Title: 'Retour 7 jours',
    trust3Sub: 'Échange simple et garanti',
    trust4Title: 'Qualité vérifiée',
    trust4Sub: 'Produits sélectionnés et garantis',
    catalogTitle: 'La sélection Darna Mall',
    catalogSubtitle: 'Filtrez par univers ou recherchez un produit. Tous les prix sont en Dinars Tunisiens TTC.',
    searchPlaceholder: 'Rechercher un produit, marque ou univers...',
    sortLabel: 'Trier',
    sortFeatured: 'En vedette',
    sortPriceAsc: 'Prix croissant',
    sortPriceDesc: 'Prix décroissant',
    sortRating: 'Mieux notés',
    resultsCount: 'produits disponibles',
    emptyCatalogTitle: 'Aucun produit ne correspond à votre recherche',
    emptyCatalogSub: 'Essayez d’autres mots-clés ou réinitialisez les filtres.',
    resetFilters: 'Afficher tout',
    addToCart: 'Ajouter',
    added: 'Ajouté',
    quickView: 'Voir',
    outOfStock: 'Rupture',
    inStock: 'En stock',
    lowStock: 'Stock limité',
    orderNowCod: 'Commander (Paiement livraison)',
    selectVariant: 'Choisir la finition / couleur',
    quantity: 'Quantité',
    specifications: 'Caractéristiques',
    reviews: 'Avis clients',
    writeReview: 'Laisser un avis',
    yourName: 'Votre nom',
    yourCity: 'Gouvernorat',
    yourComment: 'Votre retour sur le produit',
    submitReview: 'Publier',
    reviewAdded: 'Merci, votre avis a été ajouté.',
    cartTitle: 'Votre panier',
    cartEmptyTitle: 'Votre panier est vide',
    cartEmptySub: 'Ajoutez vos articles favoris pour profiter de la livraison rapide partout en Tunisie.',
    continueShopping: 'Parcourir la boutique',
    freeShippingUnlocked: 'Bravo ! Vous bénéficiez de la livraison gratuite.',
    freeShippingRemaining: 'Plus que {amount} pour la livraison gratuite.',
    subtotal: 'Sous-total',
    shipping: 'Livraison',
    free: 'Gratuite',
    discount: 'Remise',
    total: 'Total à payer',
    proceedCheckout: 'Finaliser la commande',
    promoPlaceholder: 'Code promo (ex: DARNA10)',
    applyPromo: 'Appliquer',
    promoApplied: 'Code appliqué',
    promoInvalid: 'Code invalide',
    checkoutTitle: 'Finaliser la commande',
    checkoutSubtitle: 'Complétez vos coordonnées de livraison en Tunisie. Paiement à la réception.',
    fullName: 'Nom complet',
    phone: 'Téléphone',
    phoneHint: 'Numéro tunisien à 8 chiffres (ex : 55123456)',
    governorate: 'Gouvernorat',
    city: 'Délégation / Ville',
    address: 'Adresse détaillée',
    notes: 'Instructions pour le livreur (optionnel)',
    paymentMethod: 'Mode de paiement',
    codLabel: 'Paiement à la livraison',
    codSub: 'Réglez en espèces à la réception de votre colis',
    cardLabel: 'Carte bancaire / e-Dinar',
    cardSub: 'Réservation immédiate et règlement après appel de confirmation',
    confirmOrder: 'Confirmer la commande',
    orderConfirmedTitle: 'Commande confirmée',
    orderConfirmedSub: 'Notre équipe vous contactera par téléphone pour valider le créneau de livraison.',
    orderNumber: 'Référence',
    trackThisOrder: 'Suivre ma commande',
    backToStore: 'Retour à la boutique',
    trackingTitle: 'Suivi de commande',
    trackingSubtitle: 'Recherchez par référence ou consultez vos commandes récentes enregistrées.',
    trackingPlaceholder: 'Référence (ex: DM-2041)',
    trackingBtn: 'Rechercher',
    noOrdersTitle: 'Aucune commande enregistrée',
    noOrdersSub: 'Vos commandes Darna Mall apparaîtront ici pour un suivi étape par étape.',
    recentOrders: 'Commandes récentes',
    sellerTitle: 'Espace Marchand — Vendre avec nous',
    sellerSubtitle: 'Publiez de nouveaux produits directement sur Darna Mall et mettez à jour vos commandes.',
    sellerAddProduct: 'Ajouter un produit',
    sellerOrders: 'Gérer les commandes',
    sellerMetricProducts: 'Produits actifs',
    sellerMetricOrders: 'Commandes reçues',
    sellerMetricRevenue: 'Chiffre d’affaires',
    sellerMetricPending: 'À traiter',
    wishlistTitle: 'Mes favoris',
    wishlistSubtitle: 'Les articles que vous avez mis de côté.',
    wishlistEmpty: 'Aucun article enregistré dans vos favoris.',
    promiseEyebrow: 'Couverture nationale',
    promiseTitle: 'Livré chez vous partout en Tunisie',
    promiseSubtitle: 'Sélectionnez votre gouvernorat pour estimer les frais et le délai de livraison.',
    calcTitle: 'Estimateur de livraison',
    calcGovLabel: 'Gouvernorat',
    calcOrderValue: 'Montant actuel du panier',
    calcFeeLabel: 'Frais de livraison',
    calcEtaLabel: 'Délai estimé',
    footerTagline: 'La destination tunisienne pour un shopping fiable et élégant.',
    footerShop: 'Univers',
    footerService: 'Service client',
    footerContact: 'Contact',
    footerRights: 'Tous droits réservés — Darna Mall Tunisie',
  },
};
