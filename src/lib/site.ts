// One place for the facts every page uses. Change them here, never in a page.

export const SITE = {
  name: 'Undeleter',
  appName: 'Undeleter Recover Files & Data',
  publisher: 'MobiSaving Technologies',
  packageName: 'inshot.data.recovery.restore.deleted.data.diskdigger',
  defaultDescription:
    'Recover deleted photos, videos, audio and documents on Android. No root, no account, and your files never leave your phone.',
  locale: 'en',
  ogImage: '/og/default.png',
  // Photo Guard keeps copies for 7 days free, 30 days with Premium. Never round this up.
  photoGuardDaysFree: 7,
  photoGuardDaysPremium: 30,
} as const;

/**
 * The site stays out of search engines until this is true (PUBLIC_LAUNCHED=true at build time).
 * Turn it on only when the site is served from undeleter.app.
 */
export const LAUNCHED = import.meta.env.PUBLIC_LAUNCHED === 'true';

/** Umami website id. Analytics load only when this is set and the site is launched. */
export const UMAMI_ID: string | undefined = import.meta.env.PUBLIC_UMAMI_ID || undefined;
export const UMAMI_SRC = import.meta.env.PUBLIC_UMAMI_SRC || 'https://cloud.umami.is/script.js';

/** Main navigation; labels come from each language's ui.nav. */
export const NAV = [
  { key: 'features', href: '/features/' },
  { key: 'guides', href: '/guides/' },
  { key: 'how', href: '/how-it-works/' },
  { key: 'faq', href: '/faq/' },
] as const;

export const FOOTER_LINKS = [
  { key: 'privacy', href: '/privacy-policy/' },
  { key: 'terms', href: '/terms/' },
  { key: 'contact', href: '/contact/' },
] as const;
