/**
 * Returns true if the painting title indicates the piece is available for purchase.
 */
export const isAvailable = (title: string): boolean =>
  title.toLowerCase().includes('available');

const SMALL_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'en',
  'for', 'if', 'in', 'nor', 'of', 'on', 'or', 'so',
  'the', 'to', 'via', 'vs', 'yet',
]);

/**
 * Strips the availability/price suffix from a painting title, collapses
 * extra whitespace, and normalizes to title case so the dad can type however
 * he likes in Contentful (ALL CAPS, mixed, etc.) and it renders cleanly.
 *
 *   "OUTSIDE OF PARADISE 2022 (Available $)"  → "Outside of Paradise 2022"
 *   "luke 23:42  (The Weeping Sicario) 2020"  → "Luke 23:42 (the Weeping Sicario) 2020"
 */
export const cleanTitle = (title: string): string => {
  const stripped = title.replace(/\s*\([^)]*available[^)]*\)/gi, '').trim();
  return stripped
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word, index) => {
      const bare = word.replace(/[^a-záéíóúüñ]/gi, '');
      if (index === 0 || !SMALL_WORDS.has(bare)) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word;
    })
    .join(' ');
};
