import type { GovernorateInfo } from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 199;
export const PROMO_CODES: Record<string, { discountRate: number; labelAr: string; labelFr: string }> = {
  DARNA10: {
    discountRate: 0.1,
    labelAr: 'خصم 10% للطلب عبر دارنا مول',
    labelFr: '10% de remise Darna Mall',
  },
  TUNISIA15: {
    discountRate: 0.15,
    labelAr: 'عرض خاص — خصم 15%',
    labelFr: 'Offre spéciale — 15%',
  },
};

export const TUNISIA_GOVERNORATES: GovernorateInfo[] = [
  { id: 'tunis', nameAr: 'تونس', nameFr: 'Tunis', shippingFee: 7, etaAr: 'خلال 24 ساعة', etaFr: 'Sous 24h', zone: 'grand-tunis' },
  { id: 'ariana', nameAr: 'أريانة', nameFr: 'Ariana', shippingFee: 7, etaAr: 'خلال 24 ساعة', etaFr: 'Sous 24h', zone: 'grand-tunis' },
  { id: 'ben-arous', nameAr: 'بن عروس', nameFr: 'Ben Arous', shippingFee: 7, etaAr: 'خلال 24 ساعة', etaFr: 'Sous 24h', zone: 'grand-tunis' },
  { id: 'manouba', nameAr: 'منوبة', nameFr: 'La Manouba', shippingFee: 7, etaAr: 'خلال 24 ساعة', etaFr: 'Sous 24h', zone: 'grand-tunis' },
  { id: 'nabeul', nameAr: 'نابل', nameFr: 'Nabeul', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'coast' },
  { id: 'sousse', nameAr: 'سوسة', nameFr: 'Sousse', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'coast' },
  { id: 'monastir', nameAr: 'المنستير', nameFr: 'Monastir', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'coast' },
  { id: 'mahdia', nameAr: 'المهدية', nameFr: 'Mahdia', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'coast' },
  { id: 'sfax', nameAr: 'صفاقس', nameFr: 'Sfax', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'coast' },
  { id: 'bizerte', nameAr: 'بنزرت', nameFr: 'Bizerte', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'coast' },
  { id: 'zaghouan', nameAr: 'زغوان', nameFr: 'Zaghouan', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'interior' },
  { id: 'beja', nameAr: 'باجة', nameFr: 'Béja', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'interior' },
  { id: 'jendouba', nameAr: 'جندوبة', nameFr: 'Jendouba', shippingFee: 9, etaAr: '48 ساعة', etaFr: '48h', zone: 'interior' },
  { id: 'kef', nameAr: 'الكاف', nameFr: 'Le Kef', shippingFee: 9, etaAr: '48 ساعة', etaFr: '48h', zone: 'interior' },
  { id: 'siliana', nameAr: 'سليانة', nameFr: 'Siliana', shippingFee: 9, etaAr: '48 ساعة', etaFr: '48h', zone: 'interior' },
  { id: 'kairouan', nameAr: 'القيروان', nameFr: 'Kairouan', shippingFee: 8, etaAr: '24 - 48 ساعة', etaFr: '24 à 48h', zone: 'interior' },
  { id: 'kasserine', nameAr: 'القصرين', nameFr: 'Kasserine', shippingFee: 9, etaAr: '48 - 72 ساعة', etaFr: '48 à 72h', zone: 'interior' },
  { id: 'sidi-bouzid', nameAr: 'سيدي بوزيد', nameFr: 'Sidi Bouzid', shippingFee: 9, etaAr: '48 - 72 ساعة', etaFr: '48 à 72h', zone: 'interior' },
  { id: 'gabes', nameAr: 'قابس', nameFr: 'Gabès', shippingFee: 9, etaAr: '48 ساعة', etaFr: '48h', zone: 'south' },
  { id: 'medenine', nameAr: 'مدنين', nameFr: 'Médenine', shippingFee: 9, etaAr: '48 - 72 ساعة', etaFr: '48 à 72h', zone: 'south' },
  { id: 'gafsa', nameAr: 'قفصة', nameFr: 'Gafsa', shippingFee: 9, etaAr: '48 - 72 ساعة', etaFr: '48 à 72h', zone: 'south' },
  { id: 'tozeur', nameAr: 'توزر', nameFr: 'Tozeur', shippingFee: 10, etaAr: '48 - 72 ساعة', etaFr: '48 à 72h', zone: 'south' },
  { id: 'kebili', nameAr: 'قبلي', nameFr: 'Kébili', shippingFee: 10, etaAr: '48 - 72 ساعة', etaFr: '48 à 72h', zone: 'south' },
  { id: 'tataouine', nameAr: 'تطاوين', nameFr: 'Tataouine', shippingFee: 10, etaAr: '48 - 72 ساعة', etaFr: '48 à 72h', zone: 'south' },
];

export function getGovernorateById(id: string): GovernorateInfo {
  return TUNISIA_GOVERNORATES.find((g) => g.id === id) ?? TUNISIA_GOVERNORATES[0];
}

export function formatPrice(amount: number, lang: 'ar' | 'fr'): string {
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return lang === 'ar' ? `${formatted} د.ت` : `${formatted} DT`;
}
