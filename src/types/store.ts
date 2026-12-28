export type Language = 'ar' | 'fr';

export type CategoryId =
  | 'all'
  | 'electronics'
  | 'home'
  | 'kitchen'
  | 'beauty'
  | 'fashion';

export type ArtworkId =
  | 'espresso'
  | 'headphones'
  | 'airfryer'
  | 'teaset'
  | 'oud'
  | 'smartwatch'
  | 'lamp'
  | 'bag'
  | 'vacuum'
  | 'speaker'
  | 'skincare'
  | 'cushions';

export type ActiveView = 'home' | 'tracking' | 'seller' | 'wishlist';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export type PaymentMethod = 'cod' | 'card';

export type OrderStatus = 'confirmed' | 'preparing' | 'shipping' | 'delivered';

export interface ProductVariant {
  id: string;
  labelAr: string;
  labelFr: string;
  swatch: string;
}

export interface ProductReview {
  id: string;
  author: string;
  cityAr: string;
  cityFr: string;
  rating: number;
  commentAr: string;
  commentFr: string;
  date: string;
}

export interface ProductSpec {
  labelAr: string;
  labelFr: string;
  valueAr: string;
  valueFr: string;
}

export interface Product {
  id: string;
  sku: string;
  category: Exclude<CategoryId, 'all'>;
  brandAr: string;
  brandFr: string;
  nameAr: string;
  nameFr: string;
  shortAr: string;
  shortFr: string;
  descriptionAr: string;
  descriptionFr: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  artworkId?: ArtworkId;
  imageUrl?: string;
  tagAr?: string;
  tagFr?: string;
  variants: ProductVariant[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  featured?: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface GovernorateInfo {
  id: string;
  nameAr: string;
  nameFr: string;
  shippingFee: number;
  etaAr: string;
  etaFr: string;
  zone: 'grand-tunis' | 'coast' | 'interior' | 'south';
}

export interface OrderItemSnapshot {
  productId: string;
  nameAr: string;
  nameFr: string;
  variantLabelAr: string;
  variantLabelFr: string;
  unitPrice: number;
  quantity: number;
  artworkId?: ArtworkId;
  imageUrl?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customerName: string;
  phone: string;
  governorateId: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  promoCode?: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  items: OrderItemSnapshot[];
}
