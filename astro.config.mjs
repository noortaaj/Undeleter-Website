// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL and BASE_PATH let the same code build for undeleter.app (the default)
// or for a temporary preview such as https://noortaaj.github.io/Undeleter-Website.
// Both are typed by hand into GitHub, so tidy them: trim spaces, add a missing https://,
// accept the whole preview address in either variable, and normalise the slashes.
function readSiteAndBase() {
  const rawSite = (process.env.SITE_URL ?? '').trim();
  const rawBase = (process.env.BASE_PATH ?? '').trim();

  let site = 'https://undeleter.app';
  let base = '/';
  if (rawSite) {
    const u = new URL(/^https?:\/\//i.test(rawSite) ? rawSite : `https://${rawSite}`);
    site = u.origin;
    if (u.pathname !== '/') base = u.pathname;
  }
  if (rawBase) {
    base = /^https?:\/\//i.test(rawBase) ? new URL(rawBase).pathname : rawBase;
  }
  const trimmed = base.replace(/^\/+|\/+$/g, '');
  base = trimmed ? `/${trimmed}` : '/';
  return { site, base };
}
const { site, base } = readSiteAndBase();
console.log(`[undeleter] building for ${site}${base === '/' ? '/' : `${base}/`}`);

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Adds hreflang links between the language versions of each page (see src/i18n/locales.ts).
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es', de: 'de', fr: 'fr', it: 'it', pt: 'pt', id: 'id', ru: 'ru', ar: 'ar' },
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
