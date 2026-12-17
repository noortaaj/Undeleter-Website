import { url } from '../lib/urls';
import { DEFAULT_LANG, ENGLISH_ONLY_PATHS, LANGS, isLang, type Lang } from './locales';
import type { Dict } from './en';

export * from './locales';
export type { Dict };

// One file per language (src/i18n/<lang>.ts). A language is built only once its file exists.
const files = import.meta.glob<{ default: Dict }>('./{en,es,de,fr,it,pt,id,ru,ar}.ts', { eager: true });
const DICTS = Object.fromEntries(
  LANGS.filter((l) => files[`./${l}.ts`]).map((l) => [l, files[`./${l}.ts`].default]),
) as Partial<Record<Lang, Dict>>;

/** Languages that have a translation file, English first. These are the only ones built. */
export const BUILT_LANGS = LANGS.filter((l) => DICTS[l]);
/** Built languages that live under their own folder. (Shadows the list in locales.ts.) */
export const PREFIXED_LANGS = BUILT_LANGS.filter((l) => l !== DEFAULT_LANG);

/** All text for one language. */
export const t = (lang: Lang): Dict => {
  const d = DICTS[lang];
  if (!d) throw new Error(`No translation file src/i18n/${lang}.ts`);
  return d;
};

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** The page's path without the deploy base or language folder, e.g. "/faq/". */
export function pagePath(pathname: string): string {
  let p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  if (!p.startsWith('/')) p = `/${p}`;
  const first = p.split('/')[1];
  if (isLang(first) && first !== DEFAULT_LANG) p = p.slice(first.length + 1) || '/';
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return p;
}

/** The language of the page being built, read from its address. */
export function langOf(u: URL): Lang {
  const p = u.pathname.startsWith(BASE) ? u.pathname.slice(BASE.length) : u.pathname;
  const first = p.split('/')[1];
  return isLang(first) ? first : DEFAULT_LANG;
}

/** A site path in a given language, with the deploy base: lurl('es', '/faq/') -> "/es/faq/". */
export function lurl(lang: Lang, path: string): string {
  if (/^[a-z]+:/i.test(path) || path.startsWith('#')) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  if (lang === DEFAULT_LANG || ENGLISH_ONLY_PATHS.includes(p)) return url(p);
  return url(`/${lang}${p}`);
}

/**
 * Turns a translated HTML snippet into page HTML: links written as href="@/faq/" point to that
 * page in the given language. Only for our own dictionary text, never for user input.
 */
export function rich(html: string, lang: Lang): string {
  return html.replace(/href="@(\/[^"]*)"/g, (_, p: string) => `href="${lurl(lang, p)}"`);
}

/** The same page in every language, for hreflang tags and the language menu. */
export function alternates(path: string, translated = true): { lang: Lang; href: string }[] {
  if (!translated || ENGLISH_ONLY_PATHS.includes(path)) return [{ lang: DEFAULT_LANG, href: url(path) }];
  return BUILT_LANGS.map((l) => ({ lang: l, href: lurl(l, path) }));
}
