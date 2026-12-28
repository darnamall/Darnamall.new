/**
 * Bilingual French & Arabic search normalization utility.
 * Normalizes Arabic hamza variants, ta marbuta, alif maqsura, diacritics (tashkeel),
 * tatweel, and French accents so global product search matches accurately in both languages.
 */

export function normalizeSearchText(input: string): string {
  if (!input) return '';
  return input
    .toLowerCase()
    // Remove French accents / diacritics
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // Remove Arabic tashkeel (diacritics) and tatweel
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    // Normalize Arabic alif / hamza variants
    .replace(/[أإآٱ]/g, 'ا')
    // Normalize alif maqsura to ya
    .replace(/ى/g, 'ي')
    // Normalize ta marbuta to ha
    .replace(/ة/g, 'ه')
    // Normalize hamza on waw / ya
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    // Collapse whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesNormalizedQuery(fields: (string | undefined)[], query: string): boolean {
  const normQuery = normalizeSearchText(query);
  if (!normQuery) return true;
  const tokens = normQuery.split(' ').filter(Boolean);
  const haystack = normalizeSearchText(fields.filter(Boolean).join(' '));
  return tokens.every((token) => haystack.includes(token));
}
