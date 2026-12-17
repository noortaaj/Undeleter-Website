// Registry of guides: the guides index, related-guide links and the sitemap all read from here.
// Add a guide by adding an entry here and a page at src/pages/guides/<slug>.astro.

import type { IconName } from '../components/Icon.astro';

export interface GuideMeta {
  slug: string;
  /** <title>; the brand is appended automatically. Keep under about 60 characters. */
  title: string;
  /** The page's H1. */
  h1: string;
  /** Meta description, 140-160 characters. */
  description: string;
  /** One or two lines for cards. */
  card: string;
  icon: IconName;
  /** ISO dates. Update `updated` whenever the steps change. */
  published: string;
  updated: string;
  /** Minutes, for the "x min read" line. */
  minutes: number;
  related: string[];
}

export const GUIDES: GuideMeta[] = [
  {
    slug: 'recover-deleted-photos-android-no-root',
    title: 'Recover Deleted Photos on Android Without Root',
    h1: 'How to recover deleted photos on Android without root',
    description:
      'Step-by-step: check your trash folders first, then scan your phone for deleted photos without root. What works, what does not, and how to never lose a photo again.',
    card: 'The free places to check first, then how to scan your phone for deleted photos, no root needed.',
    icon: 'image',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 6,
    related: ['check-recently-deleted-first', 'recover-deleted-photos-samsung', 'recover-deleted-videos-android'],
  },
  {
    slug: 'recover-deleted-videos-android',
    title: 'How to Recover Deleted Videos on Android',
    h1: 'How to recover deleted videos on Android',
    description:
      'Deleted a video on your Android phone? Check these trash folders first, then scan for deleted and hidden videos. Why videos get overwritten fast, and what to do right now.',
    card: 'Videos get overwritten faster than photos. What to do right away, and how to get them back.',
    icon: 'video',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 5,
    related: ['recover-deleted-photos-android-no-root', 'check-recently-deleted-first', 'recover-deleted-files-and-media-android'],
  },
  {
    slug: 'recover-deleted-files-and-media-android',
    title: 'Recover Deleted Files and Documents on Android',
    h1: 'How to recover deleted files, audio and documents on Android',
    description:
      'Recover deleted documents, voice notes and other files on Android: where deleted files go, which trash to check, and how to find files saved under the wrong name.',
    card: 'Documents, voice notes, music and other files: where they go when deleted, and how to find them.',
    icon: 'document',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 6,
    related: ['recover-deleted-photos-android-no-root', 'recover-deleted-videos-android', 'check-recently-deleted-first'],
  },
  {
    slug: 'check-recently-deleted-first',
    title: 'Deleted a Photo? Check These Android Trash Folders',
    h1: 'Deleted a photo by mistake? Check these trash folders first',
    description:
      'Before you install anything, check the Recently deleted, Trash and Recycle bin folders on your Android phone. Where each one is, and how long it keeps your files.',
    card: 'Most deleted photos are still in a trash folder. Where to look on Android, in two minutes.',
    icon: 'trash',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 4,
    related: ['recover-deleted-photos-android-no-root', 'recover-deleted-photos-samsung', 'recover-deleted-videos-android'],
  },
  {
    slug: 'recover-deleted-photos-samsung',
    title: 'Recover Deleted Photos on Samsung Galaxy',
    h1: 'How to recover deleted photos on a Samsung Galaxy phone',
    description:
      'Recover deleted photos on Samsung Galaxy: the Gallery Recycle bin, My Files trash, OneDrive and Google Photos, then how to scan the phone when the bins are empty.',
    card: 'Gallery Recycle bin, My Files, OneDrive and Google Photos, then a scan when the bins are empty.',
    icon: 'android',
    published: '2026-12-17',
    updated: '2026-12-17',
    minutes: 5,
    related: ['check-recently-deleted-first', 'recover-deleted-photos-android-no-root', 'recover-deleted-videos-android'],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Guides each feature page links to, so feature pages and guides pass links both ways. */
export const FEATURE_GUIDES: Record<string, string[]> = {
  'photo-recovery': ['recover-deleted-photos-android-no-root', 'check-recently-deleted-first', 'recover-deleted-photos-samsung'],
  'video-recovery': ['recover-deleted-videos-android', 'check-recently-deleted-first'],
  'deep-scan': ['recover-deleted-files-and-media-android', 'recover-deleted-videos-android'],
  'photo-guard': ['recover-deleted-photos-android-no-root', 'check-recently-deleted-first'],
  'duplicate-finder': [],
  'compress-photos-videos': [],
};
