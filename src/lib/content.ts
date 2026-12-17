// The shape of the shared content (icons, slugs, links, screenshots). The words live in src/i18n/<lang>.ts.
// Every claim there must match the app (store listing, privacy policy, terms). If the app changes, change every language.

import type { FaqItem } from './schema';
import type { IconName } from '../components/Icon.astro';
import { t, type Lang } from '../i18n';
import type { Section } from '../i18n/en';

export type ShotKey = 'home' | 'preview' | 'deep-scan' | 'guard' | 'free-space' | 'files';
export type { Section };

export interface Feature {
  slug: string;
  name: string;
  icon: IconName;
  tone: 'teal' | 'violet';
  card: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  shot?: ShotKey;
  shotAlt?: string;
  sections: Section[];
  faq: FaqItem[];
  related: string[];
}

const FEATURE_META: { slug: string; icon: IconName; tone: 'teal' | 'violet'; shot?: ShotKey; related: string[] }[] = [
  { slug: 'photo-recovery', icon: 'image', tone: 'teal', shot: 'preview', related: ['video-recovery', 'deep-scan', 'photo-guard'] },
  { slug: 'video-recovery', icon: 'video', tone: 'violet', shot: 'files', related: ['photo-recovery', 'deep-scan', 'photo-guard'] },
  { slug: 'deep-scan', icon: 'deep-scan', tone: 'violet', shot: 'deep-scan', related: ['photo-recovery', 'video-recovery', 'photo-guard'] },
  { slug: 'photo-guard', icon: 'shield', tone: 'teal', shot: 'guard', related: ['photo-recovery', 'deep-scan', 'duplicate-finder'] },
  { slug: 'duplicate-finder', icon: 'copy', tone: 'violet', shot: 'free-space', related: ['compress-photos-videos', 'photo-guard', 'deep-scan'] },
  { slug: 'compress-photos-videos', icon: 'compress', tone: 'teal', shot: 'free-space', related: ['duplicate-finder', 'photo-guard', 'photo-recovery'] },
];

export const FEATURE_SLUGS = FEATURE_META.map((f) => f.slug);

const TRUST_ICONS: IconName[] = ['android', 'wifi-off', 'user-off', 'eye'];
const HOW_ICONS: IconName[] = ['search', 'eye', 'restore'];
const FILE_ICONS: IconName[] = ['image', 'video', 'audio', 'document'];
const EXTRA_ICONS: IconName[] = ['trash', 'folder', 'lock', 'storage'];

/** Which FAQ answers the home page repeats: [group, item]. */
const HOME_FAQ_PICKS: [number, number][] = [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0], [0, 7]];

export function content(lang: Lang) {
  const c = t(lang).content;
  const features: Feature[] = FEATURE_META.map((m) => {
    const text = c.features[m.slug];
    if (!text) throw new Error(`Feature "${m.slug}" has no ${lang} text`);
    return { ...m, ...text };
  });
  return {
    TRUST_POINTS: c.trust.map((x, i) => ({ icon: TRUST_ICONS[i], ...x })),
    HOW_STEPS: c.how.map((x, i) => ({ icon: HOW_ICONS[i], ...x })),
    FILE_TYPES: c.fileTypes.map((x, i) => ({ icon: FILE_ICONS[i], ...x })),
    EXTRAS: c.extras.map((x, i) => ({ icon: EXTRA_ICONS[i], ...x })),
    FEATURES: features,
    featureBySlug: (slug: string) => features.find((f) => f.slug === slug),
    FAQ_GROUPS: c.faqGroups,
    HOME_FAQ: HOME_FAQ_PICKS.map(([g, i]) => c.faqGroups[g].items[i]),
  };
}

export const CONTACT_EMAIL = 'appssupertech@gmail.com';
