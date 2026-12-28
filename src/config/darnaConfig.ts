/**
 * DARNA MALL — Centralized Official Brand, Owner & Payment Configuration
 *
 * Single source of truth used across customer checkout, seller services,
 * legal pages, and DARNA ADMIN HQ.
 *
 * NOTE: Protected financial settings can only be modified by the Super Owner
 * via Firestore Security Rules (`darna.market216@gmail.com`).
 */

export const DARNA_CONFIG = {
  APP_NAME: 'DARNA MALL',
  APP_NAME_AR: 'دارنا مول',
  SLOGAN: 'المحل متاعك',
  DEFAULT_LANGUAGE: 'fr' as const,
  SECONDARY_LANGUAGE: 'ar' as const,

  // Official Super Owner (Permanent Root Admin)
  OWNER_EMAIL: 'darna.market216@gmail.com',

  // Official Application Contact Email
  CONTACT_EMAIL: 'contact@darnamall.tn',

  // Official Tunisian Payment Methods (SAME NUMBER FOR BOTH — DO NOT ALTER)
  FLOUCI_NUMBER: '28013199',
  D17_NUMBER: '28013199',

  // Featured Product/Store Paid Promotion Packages (TND)
  FEATURED_PACKAGES: [
    { id: '1d', days: 1, priceTnd: 2, labelFr: '1 jour — 2 TND', labelAr: 'يوم واحد — 2 د.ت' },
    { id: '3d', days: 3, priceTnd: 5, labelFr: '3 jours — 5 TND', labelAr: '3 أيام — 5 د.ت' },
    { id: '7d', days: 7, priceTnd: 10, labelFr: '7 jours — 10 TND', labelAr: '7 أيام — 10 د.ت' },
  ] as const,

  // Official Social Media Promotion Pricing (Facebook / Instagram)
  SOCIAL_PROMO_PACKAGES: [
    { id: 'image', priceTnd: 5, labelFr: 'Publication Image — 5 TND', labelAr: 'منشور صورة — 5 د.ت' },
    { id: 'video', priceTnd: 10, labelFr: 'Publication Vidéo — 10 TND', labelAr: 'منشور فيديو — 10 د.ت' },
  ] as const,

  // Loyalty Defaults (DARNA FIDÉLITÉ)
  LOYALTY_POINTS_PER_TND: 1,

  // Delivery threshold
  FREE_DELIVERY_THRESHOLD_TND: 199,
  STANDARD_DELIVERY_FEE_TND: 7,
  EXPRESS_DELIVERY_FEE_TND: 9,

  // Logo asset path
  LOGO_PATH: '/assets/aistudio/1796498123910_27b427f0.jpg',
} as const;

export function isSuperOwnerEmail(email?: string | null): boolean {
  return Boolean(email && email.toLowerCase() === DARNA_CONFIG.OWNER_EMAIL.toLowerCase());
}
