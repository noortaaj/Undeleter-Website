import { SITE } from './site';
import { PLAY_URL } from './urls';

// schema.org builders. Only facts we can stand behind: no rating or install count
// unless someone keeps them current, because stale numbers in markup are a policy problem.

export function organization(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}#organization`,
    name: SITE.publisher,
    url: siteUrl,
  };
}

export function website(siteUrl: string, inLanguage: string = SITE.locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}#website`,
    name: SITE.name,
    url: siteUrl,
    inLanguage,
    publisher: { '@id': `${siteUrl}#organization` },
  };
}

export function softwareApplication(siteUrl: string, opts: { description?: string; screenshots?: string[]; inLanguage?: string } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: SITE.appName,
    alternateName: SITE.name,
    operatingSystem: 'Android',
    applicationCategory: 'UtilitiesApplication',
    description: opts.description ?? SITE.defaultDescription,
    downloadUrl: PLAY_URL,
    installUrl: PLAY_URL,
    url: siteUrl,
    ...(opts.inLanguage ? { inLanguage: opts.inLanguage } : {}),
    ...(opts.screenshots?.length ? { screenshot: opts.screenshots } : {}),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': `${siteUrl}#organization` },
  };
}

export interface FaqItem {
  q: string;
  /** Plain text answer. Keep it the same as what the page shows. */
  a: string;
}

export function faqPage(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function breadcrumbs(siteUrl: string, trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: new URL(t.path, siteUrl).toString(),
    })),
  };
}

export function article(siteUrl: string, a: { title: string; description: string; path: string; published: string; updated?: string; image?: string; inLanguage?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    ...(a.inLanguage ? { inLanguage: a.inLanguage } : {}),
    description: a.description,
    mainEntityOfPage: new URL(a.path, siteUrl).toString(),
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    ...(a.image ? { image: new URL(a.image, siteUrl).toString() } : {}),
    author: { '@id': `${siteUrl}#organization` },
    publisher: { '@id': `${siteUrl}#organization` },
  };
}
