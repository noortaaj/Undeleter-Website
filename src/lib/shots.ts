import type { ImageMetadata } from 'astro';
import type { ShotKey } from './content';
// Current Play screenshots (store-listing/graphics/en-US, 18 November 2026; see that folder's README).
// screenshot-1 carries the "250,000+ users" laurel. It is left out so the site never shows a count
// that could fall out of date; add it only if someone keeps that figure checked against Play Console.
import preview from '../assets/screenshots/en/screenshot-2.png';
import deepScan from '../assets/screenshots/en/screenshot-3.png';
import guard from '../assets/screenshots/en/screenshot-4.png';
import freeSpace from '../assets/screenshots/en/screenshot-5.png';
import files from '../assets/screenshots/en/screenshot-6.png';

export const SHOTS: Record<ShotKey, ImageMetadata> = {
  preview,
  'deep-scan': deepScan,
  guard,
  'free-space': freeSpace,
  files,
};
