import { SITE } from './site';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** A site-relative path with the deploy base in front, e.g. url('/faq/'). */
export function url(path: string): string {
  if (/^[a-z]+:/i.test(path)) return path;
  return BASE + (path.startsWith('/') ? path : `/${path}`);
}

export interface PlayLinkOptions {
  /** Which page or placement sent the visitor: the page slug, e.g. "home" or "guide-recover-deleted-videos". */
  campaign: string;
  /** "organic" for the site itself; use e.g. "social" or "video" for links shared elsewhere. */
  medium?: string;
  source?: string;
  /** Optional: which button on the page, e.g. "hero", "sticky", "footer". */
  content?: string;
  /** Play's "hl" value, so the listing opens in the page's language (e.g. "es", "pt_BR"). Omitted for English. */
  hl?: string;
}

/**
 * Every Google Play link on the site goes through here.
 *
 * - utm_source / utm_medium / utm_campaign on the store URL feed Play Console's
 *   Acquisition reports ("Tracked channels (UTM)"), so store visits per page show up there.
 * - `referrer` carries the same values URL-encoded, for the Play Install Referrer API,
 *   so the app can attribute installs to a page if that library is ever added.
 */
export function playLink({ campaign, medium = 'organic', source = 'website', content, hl }: PlayLinkOptions): string {
  const slug = campaign.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
  const utm = new URLSearchParams({ utm_source: source, utm_medium: medium, utm_campaign: slug });
  if (content) utm.set('utm_content', content);

  const store = new URL('https://play.google.com/store/apps/details');
  store.searchParams.set('id', SITE.packageName);
  if (hl && hl !== 'en') store.searchParams.set('hl', hl);
  for (const [k, v] of utm) store.searchParams.set(k, v);
  store.searchParams.set('referrer', utm.toString());
  return store.toString();
}

/** The plain store URL, for structured data and anywhere tracking would be wrong. */
export const PLAY_URL = `https://play.google.com/store/apps/details?id=${SITE.packageName}`;
