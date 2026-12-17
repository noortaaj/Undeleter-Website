import type { ImageMetadata } from 'astro';
import type { ShotKey } from './content';
import type { Lang } from '../i18n/locales';
// The current Play screenshots, one folder per language, copied from the Android repo's
// store-listing/graphics/<locale> (18 November 2026; see that folder's README).
// screenshot-1 carries the "250,000+ users" laurel. It is left out so the site never shows a count
// that could fall out of date; add it only if someone keeps that figure checked against Play Console.

const files = import.meta.glob<ImageMetadata>('../assets/screenshots/*/screenshot-*.png', { eager: true, import: 'default' });

const NUMBER: Record<ShotKey, number> = { preview: 2, 'deep-scan': 3, guard: 4, 'free-space': 5, files: 6 };

/** Screenshots for one language, falling back to English if one is missing. */
export function shotsFor(lang: Lang): Record<ShotKey, ImageMetadata> {
  const pick = (n: number) =>
    files[`../assets/screenshots/${lang}/screenshot-${n}.png`] ?? files[`../assets/screenshots/en/screenshot-${n}.png`];
  return Object.fromEntries(Object.entries(NUMBER).map(([k, n]) => [k, pick(n)])) as Record<ShotKey, ImageMetadata>;
}

/** English screenshots, for the English guide pages. */
export const SHOTS = shotsFor('en');
