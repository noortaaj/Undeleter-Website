import type { ImageMetadata } from 'astro';
import type { ShotKey } from './content';
import type { Lang } from '../i18n/locales';
import { SITE } from './site';
// The current Play screenshots, one folder per language, copied from the Android repo's
// store-listing/graphics/<locale> (18 November 2026; see that folder's README).
// screenshot-1 (the Home screen, used in the home page hero) carries a user count ("250,000+") and the feature
// graphics in assets/feature-graphic/ carry it too. Replace them when the Play listing's figure changes.

const files = import.meta.glob<ImageMetadata>('../assets/screenshots/*/screenshot-*.png', { eager: true, import: 'default' });

const NUMBER: Record<ShotKey, number> = { home: 1, preview: 2, 'deep-scan': 3, guard: 4, 'free-space': 5, files: 6 };

/** Screenshots for one language, falling back to English if one is missing. */
export function shotsFor(lang: Lang): Record<ShotKey, ImageMetadata> {
  const pick = (n: number) =>
    files[`../assets/screenshots/${lang}/screenshot-${n}.png`] ?? files[`../assets/screenshots/en/screenshot-${n}.png`];
  return Object.fromEntries(Object.entries(NUMBER).map(([k, n]) => [k, pick(n)])) as Record<ShotKey, ImageMetadata>;
}

/** English screenshots, for the English guide pages. */
export const SHOTS = shotsFor('en');

const graphics = import.meta.glob<ImageMetadata>('../assets/feature-graphic/*.png', { eager: true, import: 'default' });

/** The Play feature graphic (1024x500) for one language, falling back to English. */
export function featureGraphicFor(lang: Lang): ImageMetadata {
  return graphics[`../assets/feature-graphic/${lang}.png`] ?? graphics['../assets/feature-graphic/en.png'];
}

/** The social preview image for one language: its feature graphic, copied to public/og/ at a stable address. */
export const ogImageFor = (lang: Lang) => (lang === 'en' ? SITE.ogImage : `/og/${lang}.png`);
