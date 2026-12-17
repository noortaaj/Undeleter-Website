// Registry of guides: the guides index, related-guide links and the sitemap all read from here.
// To add a guide: add an entry here, its title/h1/description/card to every src/i18n/<lang>.ts,
// the English page at src/pages/guides/<slug>.astro and each translated body at src/guides/<lang>/<slug>.astro.

import type { IconName } from '../components/Icon.astro';
import { t, type Lang } from '../i18n';
import type { GuideText } from '../i18n/en';

export interface GuideMeta extends GuideText {
  slug: string;
  icon: IconName;
  /** ISO dates. Update `updated` whenever the steps change. */
  published: string;
  updated: string;
  /** Minutes, for the "x min read" line. */
  minutes: number;
  related: string[];
}

const META: Omit<GuideMeta, keyof GuideText>[] = [
  {
    slug: 'recover-deleted-photos-android-no-root',
    icon: 'image',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 6,
    related: ['check-recently-deleted-first', 'recover-deleted-photos-samsung', 'recover-deleted-videos-android'],
  },
  {
    slug: 'recover-deleted-videos-android',
    icon: 'video',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 5,
    related: ['recover-deleted-photos-android-no-root', 'check-recently-deleted-first', 'recover-deleted-files-and-media-android'],
  },
  {
    slug: 'recover-deleted-files-and-media-android',
    icon: 'document',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 6,
    related: ['recover-deleted-photos-android-no-root', 'recover-deleted-videos-android', 'check-recently-deleted-first'],
  },
  {
    slug: 'check-recently-deleted-first',
    icon: 'trash',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 4,
    related: ['recover-deleted-photos-android-no-root', 'recover-deleted-photos-samsung', 'recover-deleted-videos-android'],
  },
  {
    slug: 'recover-deleted-photos-samsung',
    icon: 'android',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 5,
    related: ['check-recently-deleted-first', 'recover-deleted-photos-android-no-root', 'recover-deleted-videos-android'],
  },
];

export const GUIDE_SLUGS = META.map((g) => g.slug);

/** Every guide with its text in one language. */
export function guidesFor(lang: Lang): GuideMeta[] {
  const text = t(lang).guides;
  return META.map((m) => {
    const g = text[m.slug];
    if (!g) throw new Error(`Guide "${m.slug}" has no ${lang} text in src/i18n/${lang}.ts`);
    return { ...m, ...g };
  });
}

export const guideBySlug = (slug: string, lang: Lang = 'en') => guidesFor(lang).find((g) => g.slug === slug);

/** Guides each feature page links to, so feature pages and guides pass links both ways. */
export const FEATURE_GUIDES: Record<string, string[]> = {
  'photo-recovery': ['recover-deleted-photos-android-no-root', 'check-recently-deleted-first', 'recover-deleted-photos-samsung'],
  'video-recovery': ['recover-deleted-videos-android', 'check-recently-deleted-first'],
  'deep-scan': ['recover-deleted-files-and-media-android', 'recover-deleted-videos-android'],
  'photo-guard': ['recover-deleted-photos-android-no-root', 'check-recently-deleted-first'],
  'duplicate-finder': [],
  'compress-photos-videos': [],
};
