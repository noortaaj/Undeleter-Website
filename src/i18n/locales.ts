// The site's languages: the same nine as the app and its Play listing.
// English lives at the root ("/"); every other language under its own folder ("/es/", "/de/" …).

export const LOCALES = {
  en: { name: 'English', htmlLang: 'en', hreflang: 'en', og: 'en_US', intl: 'en-GB', play: 'en', dir: 'ltr', shots: 'en' },
  es: { name: 'Español', htmlLang: 'es', hreflang: 'es', og: 'es_ES', intl: 'es-ES', play: 'es', dir: 'ltr', shots: 'es' },
  de: { name: 'Deutsch', htmlLang: 'de', hreflang: 'de', og: 'de_DE', intl: 'de-DE', play: 'de', dir: 'ltr', shots: 'de' },
  fr: { name: 'Français', htmlLang: 'fr', hreflang: 'fr', og: 'fr_FR', intl: 'fr-FR', play: 'fr', dir: 'ltr', shots: 'fr' },
  it: { name: 'Italiano', htmlLang: 'it', hreflang: 'it', og: 'it_IT', intl: 'it-IT', play: 'it', dir: 'ltr', shots: 'it' },
  pt: { name: 'Português', htmlLang: 'pt-BR', hreflang: 'pt', og: 'pt_BR', intl: 'pt-BR', play: 'pt_BR', dir: 'ltr', shots: 'pt' },
  id: { name: 'Bahasa Indonesia', htmlLang: 'id', hreflang: 'id', og: 'id_ID', intl: 'id-ID', play: 'id', dir: 'ltr', shots: 'id' },
  ru: { name: 'Русский', htmlLang: 'ru', hreflang: 'ru', og: 'ru_RU', intl: 'ru-RU', play: 'ru', dir: 'ltr', shots: 'ru' },
  ar: { name: 'العربية', htmlLang: 'ar', hreflang: 'ar', og: 'ar_AR', intl: 'ar', play: 'ar', dir: 'rtl', shots: 'ar' },
} as const;

export type Lang = keyof typeof LOCALES;
export const DEFAULT_LANG: Lang = 'en';
export const LANGS = Object.keys(LOCALES) as Lang[];

// PREFIXED_LANGS (the built ones) is exported from ./index.ts.

/** Pages that exist in English only (the legal texts). Other languages link to the English page. */
export const ENGLISH_ONLY_PATHS = ['/privacy-policy/', '/terms/'];

export const isLang = (v: string | undefined): v is Lang => !!v && v in LOCALES;
