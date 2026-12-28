export type Lang = 'fr' | 'ar';

export type UserRole = 'customer' | 'seller' | 'moderator' | 'admin' | 'super_owner';

export type StoreType =
  | 'classic'
  | 'traiteur'
  | 'clothing'
  | 'fashion_sewing'
  | 'handmade'
  | 'home_business';

export type StoreStatus = 'pending' | 'approved' | 'suspended';

export type ProductCategory =
  | 'mode'
  | 'traiteur'
  | 'artisanat'
  | 'maison'
  | 'beaute'
  | 'tech'
  | 'fetes';

export type ArtworkKind =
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
  | 'cushions'
  | 'pastries'
  | 'couscous'
  | 'caftan'
  | 'pottery'
  | 'jewelry'
  | 'giftbox';

export type PromoOfferType =
  | 'none'
  | 'percentage'
  | 'fixed'
  | 'buy2'
  | 'buy3_pack'
  | 'seasonal'
  | 'bundle';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'flouci' | 'd17';

export type PaymentStatus = 'pending' | 'approved' | 'rejected';

export type AppRoute =
  | 'home'
  | 'express'
  | 'store'
  | 'profile'
  | 'seller'
  | 'chat'
  | 'awards'
  | 'loyalty'
  | 'live'
  | 'admin'
  | 'legal';

export type LegalTab = 'about' | 'privacy' | 'terms' | 'contact' | 'support';

export interface MarketplaceUser {
  uid: string;
  displayName: string;
  email: string;
  bio: string;
  photoUrl?: string;
  coverUrl?: string;
  role: UserRole;
  phone?: string;
  governorateId: string;
  address?: string;
  followersCount: number;
  followingOwnerIds: string[];
  loyaltyPoints: number;
  isRealFirebaseAuth?: boolean;
  createdAt: string;
}

export interface StoreEntity {
  id: string;
  ownerId: string;
  ownerName: string;
  name: string;
  description: string;
  type: StoreType;
  category: ProductCategory;
  status: StoreStatus;
  specialties: string[];
  socialLinks: {
    facebook?: string;
    instagram?: string;
    whatsapp?: string;
  };
  deliveryInfo: string;
  contactPhone: string;
  city: string;
  avatarUrl?: string;
  coverUrl?: string;
  artworkKind: ArtworkKind;
  rating: number;
  reviewsCount: number;
  ordersCount: number;
  avgFulfillmentHours: number;
  featured: boolean;
  isExpressPartner: boolean;
  createdAt: string;
}

export interface FoodDetails {
  ingredients: string;
  weight: string;
  servings: string;
  prepTime: string;
  deliveryConditions: string;
}

export interface HandmadeDetails {
  materials: string;
  customizable: boolean;
  prepTime: string;
}

export interface ProductEntity {
  id: string;
  storeId: string;
  ownerId: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  promoType: PromoOfferType;
  promoLabel?: string;
  stock: number;
  available: boolean;
  images: string[];
  artworkKind: ArtworkKind;
  sizes?: string[];
  colors?: string[];
  isFeatured?: boolean;
  isSeasonal?: boolean;
  isExpress?: boolean;
  seasonTag?: string;
  foodDetails?: FoodDetails;
  handmadeDetails?: HandmadeDetails;
  rating: number;
  reviewsCount: number;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  negotiatedUnitPrice?: number;
}

export interface CartState {
  storeId: string | null;
  items: CartItem[];
  appliedRewardId?: string;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  artworkKind: ArtworkKind;
  imageUrl?: string;
}

export interface OrderEntity {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  storeId: string;
  storeName: string;
  sellerOwnerId: string;
  governorateId: string;
  city: string;
  address: string;
  notes?: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentId: string;
  paymentRef: string;
  subtotal: number;
  discount: number;
  loyaltyDiscount: number;
  shippingFee: number;
  total: number;
  appliedRewardTitle?: string;
  items: OrderItemSnapshot[];
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  id: string;
  orderId: string;
  payerId: string;
  payerName: string;
  method: PaymentMethod;
  officialNumber: '28013199';
  transactionRef: string;
  proofUrl?: string;
  amount: number;
  status: PaymentStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  purpose: 'order' | 'featured_promo' | 'social_promo';
  createdAt: string;
}

export interface NegotiationEntity {
  id: string;
  productId: string;
  productName: string;
  storeId: string;
  sellerOwnerId: string;
  customerId: string;
  customerName: string;
  originalPrice: number;
  proposedPrice: number;
  counterOfferPrice?: number;
  status: 'pending' | 'accepted' | 'rejected' | 'countered';
  message: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  imageUrl?: string;
  createdAt: string;
}

export interface ConversationEntity {
  id: string;
  storeId: string;
  storeName: string;
  customerId: string;
  customerName: string;
  sellerOwnerId: string;
  unreadByCustomer: number;
  unreadBySeller: number;
  messages: ChatMessage[];
  updatedAt: string;
}

export interface FeaturedPromoRequest {
  id: string;
  productId: string;
  productName: string;
  storeId: string;
  storeName: string;
  ownerId: string;
  packageId: '1d' | '3d' | '7d';
  days: number;
  priceTnd: number;
  paymentMethod: PaymentMethod;
  transactionRef: string;
  status: 'pending' | 'approved' | 'rejected';
  startsAt?: string;
  expiresAt?: string;
  createdAt: string;
}

export interface SocialPromoRequest {
  id: string;
  productId: string;
  productName: string;
  storeId: string;
  storeName: string;
  ownerId: string;
  platforms: ('facebook' | 'instagram')[];
  mediaType: 'image' | 'video';
  priceTnd: number;
  paymentMethod: PaymentMethod;
  transactionRef: string;
  caption: string;
  status: 'pending' | 'approved' | 'rejected' | 'published';
  createdAt: string;
}

export interface LoyaltyReward {
  id: string;
  titleFr: string;
  titleAr: string;
  descriptionFr: string;
  descriptionAr: string;
  pointsCost: number;
  type: 'discount_fixed' | 'discount_pct' | 'gift' | 'free_shipping';
  value: number;
  code: string;
  active: boolean;
}

export interface LoyaltyHistoryItem {
  id: string;
  userId: string;
  labelFr: string;
  labelAr: string;
  pointsDelta: number;
  createdAt: string;
}

export interface AwardWinnerRecord {
  weekId: string;
  mondayDate: string;
  storeId: string;
  storeName: string;
  score: number;
  rating: number;
  ordersCount: number;
  highlightFr: string;
  highlightAr: string;
}

export interface LiveComment {
  id: string;
  author: string;
  text: string;
  isModerator?: boolean;
  createdAt: string;
}

export interface LiveSession {
  id: string;
  storeId: string;
  storeName: string;
  hostName: string;
  titleFr: string;
  titleAr: string;
  status: 'live' | 'scheduled' | 'ended';
  viewerCount: number;
  likesCount: number;
  pinnedProductIds: string[];
  supervisorName: string;
  moderatorNames: string[];
  comments: LiveComment[];
  roomName: string;
}

export interface AppNotification {
  id: string;
  titleFr: string;
  titleAr: string;
  bodyFr: string;
  bodyAr: string;
  read: boolean;
  createdAt: string;
  targetRoute?: AppRoute;
}

export interface SupportTicket {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorEmail: string;
  action: string;
  target: string;
  createdAt: string;
}

export interface SeasonalEvent {
  id: string;
  titleFr: string;
  titleAr: string;
  subtitleFr: string;
  subtitleAr: string;
  active: boolean;
}

export interface AdminStaffMember {
  uid: string;
  email: string;
  name: string;
  role: 'super_owner' | 'admin' | 'moderator';
}

export interface AIAgentEntry {
  id: string;
  name: string;
  domain: string;
  enabled: boolean;
  lastSummary: string;
}

export interface HomepageSectionsConfig {
  showFeatured: boolean;
  showSeasonal: boolean;
  showPromos: boolean;
  showExpress: boolean;
  showStores: boolean;
  heroHeadlineFr: string;
  heroHeadlineAr: string;
}
