// Page copy that more than one page uses, and the data behind the feature pages.
// Every claim here must match the app (store listing, privacy policy, terms). If the app changes, change this.

import type { FaqItem } from './schema';
import type { IconName } from '../components/Icon.astro';
import { SITE } from './site';

const GUARD_FREE = `${SITE.photoGuardDaysFree} days`;
const GUARD_PREMIUM = `${SITE.photoGuardDaysPremium} days`;

export type ShotKey = 'preview' | 'deep-scan' | 'guard' | 'free-space' | 'files';

export interface Section {
  h: string;
  p?: string[];
  list?: string[];
  /** numbered steps */
  steps?: string[];
}

export interface Feature {
  slug: string;
  name: string;
  icon: IconName;
  tone: 'teal' | 'violet';
  /** One line for cards. */
  card: string;
  /** <title> (brand is appended automatically). */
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

export const TRUST_POINTS: { icon: IconName; label: string; text: string }[] = [
  { icon: 'android', label: 'No root', text: 'Works on Android 7 and later without rooting your phone.' },
  { icon: 'wifi-off', label: 'Works offline', text: 'Scanning and recovery run on your phone, even with the internet off.' },
  { icon: 'user-off', label: 'No account', text: 'Nothing to sign up for. Your files are never uploaded.' },
  { icon: 'eye', label: 'Preview first', text: 'See every file before you restore it, and restore only what you want.' },
];

export const HOW_STEPS = [
  {
    icon: 'search' as IconName,
    title: 'Scan',
    text: 'Choose Pictures, Videos, Audio or Documents, or run a Deep Scan of everything at once.',
  },
  {
    icon: 'eye' as IconName,
    title: 'Preview',
    text: 'Browse what Undeleter found. Search, sort and filter the results, and open any file to check it.',
  },
  {
    icon: 'restore' as IconName,
    title: 'Restore',
    text: 'Select the files you want and tap Restore. They are saved back to your phone, together in Recovered.',
  },
];

export const FILE_TYPES: { icon: IconName; label: string; formats: string }[] = [
  { icon: 'image', label: 'Photos', formats: 'JPG, PNG, HEIC, WebP and more' },
  { icon: 'video', label: 'Videos', formats: 'MP4, MOV, 3GP, MKV and more' },
  { icon: 'audio', label: 'Audio', formats: 'Voice notes, recordings and music' },
  { icon: 'document', label: 'Documents', formats: 'PDF, Word, Excel, PowerPoint and text files' },
];

export const FEATURES: Feature[] = [
  {
    slug: 'photo-recovery',
    name: 'Photo recovery',
    icon: 'image',
    tone: 'teal',
    card: 'Find deleted photos in trash folders, app folders and hidden places, and restore them to your gallery.',
    title: 'Recover Deleted Photos on Android Without Root',
    description:
      'Recover deleted photos on Android without root. Undeleter checks trash folders, app folders and hidden files, lets you preview every photo, then restores the ones you pick.',
    h1: 'Recover deleted photos on Android',
    lede: 'Deleted a photo by mistake? Undeleter looks where deleted photos are often left behind, shows you what it finds, and restores only the photos you choose. No root and no account.',
    shot: 'preview',
    shotAlt: 'Undeleter Smart Image Restore showing deleted photos found in trash folders and app folders, with four selected and ready to restore',
    sections: [
      {
        h: 'Where Undeleter looks for deleted photos',
        p: ['When you delete a photo, Android and many apps do not wipe it straight away. Undeleter checks the places where copies are often still sitting:'],
        list: [
          'The system trash and the recycle bins that gallery and file apps keep',
          'Trash and cache folders that other apps leave on your storage',
          'Hidden files and folders that your gallery does not show',
          'The smaller copies your phone saves for previews. When the original is gone, Undeleter can often still find one of these lower-resolution versions',
        ],
      },
      {
        h: 'Preview before you restore',
        p: [
          'Every photo shows its resolution and file size, so you can tell a full-size original from a small preview copy. Search by file name, sort and filter the results, and open any photo before you decide.',
          'Restored photos go back to your phone and are kept together in Recovered, so they are easy to find.',
        ],
      },
      {
        h: 'Photo formats',
        p: ['JPG, PNG, HEIC, WebP and other common image formats, including screenshots and photos saved from messaging apps.'],
      },
      {
        h: 'How to recover deleted photos with Undeleter',
        steps: [
          'Install Undeleter from Google Play and allow storage access, which it needs to look through your phone.',
          'Tap Pictures. The scan checks trash folders, your gallery and hidden media.',
          'Preview the photos it finds and select the ones you want.',
          'Tap Restore. Your photos are saved back to your phone.',
        ],
      },
      {
        h: 'What to expect',
        p: [
          'Undeleter can only restore photos that are still somewhere on your phone or SD card. When Android reuses the space a photo was in, that photo is overwritten and no app can bring it back. That is why scanning soon after deleting gives the best chance.',
          `To make sure you never lose a new photo again, turn on Photo Guard: it keeps a private copy of each new photo for ${GUARD_FREE} (${GUARD_PREMIUM} with Premium).`,
        ],
      },
    ],
    faq: [
      { q: 'Can I recover deleted photos on Android without root?', a: 'Yes. Undeleter does not need root. It looks for deleted photos in trash folders, app folders, hidden files and preview copies that a normal app is allowed to read.' },
      { q: 'Why is a recovered photo smaller than the original?', a: 'When the original photo is gone, Undeleter can sometimes find only the smaller copy your phone saved for previews. Each result shows its resolution and size, so you can see what you are getting before you restore it.' },
      { q: 'Where are recovered photos saved?', a: 'Back on your phone, in a Recovered folder that you can open from the app and from your gallery.' },
    ],
    related: ['video-recovery', 'deep-scan', 'photo-guard'],
  },
  {
    slug: 'video-recovery',
    name: 'Video recovery',
    icon: 'video',
    tone: 'violet',
    card: 'Find deleted and hidden videos, play them first, and restore the clips you need.',
    title: 'Recover Deleted Videos on Android',
    description:
      'Recover deleted videos on Android without root. Undeleter finds deleted and hidden MP4, MOV, 3GP and MKV videos, lets you play them first, and restores the ones you choose.',
    h1: 'Recover deleted videos on Android',
    lede: 'Undeleter looks for deleted and hidden videos on your phone and SD card, lets you play each one before you restore it, and saves the clips you pick back to your phone.',
    shot: 'files',
    shotAlt: 'Undeleter Files tab with Recovered, Trash and Optimised history, and badges for no root needed, nothing uploaded, works offline and restore from Trash',
    sections: [
      {
        h: 'Find deleted and hidden videos',
        p: ['Videos are large, so phones and apps often move them to a trash folder before they are really removed. Undeleter checks those folders, the system trash and hidden folders that your gallery does not show.'],
        list: [
          'Videos you deleted from your gallery or a file manager',
          'Videos that apps keep in hidden folders',
          'Videos on an SD card or USB drive, with Deep Scan',
        ],
      },
      {
        h: 'Play before you restore',
        p: ['Open any video in the results to watch it first. Restore only the clips you want; they are saved back to your phone and kept together in Recovered.'],
      },
      {
        h: 'Video formats',
        p: ['MP4, MOV, 3GP, MKV and other common video formats.'],
      },
      {
        h: 'How to recover deleted videos with Undeleter',
        steps: [
          'Open Undeleter and tap Videos.',
          'Wait for the scan to finish. Keep the app open while it looks through your storage.',
          'Play the videos it finds and select the ones you want.',
          'Tap Restore.',
        ],
      },
      {
        h: 'What to expect',
        p: [
          'A video can only be restored while it is still on your phone. Because videos are big, new photos, videos and app updates overwrite the space they used quickly, so scan as soon as you can and avoid recording new videos until you have.',
          'Photo Guard can keep private copies of new videos too, if you turn on Include videos.',
        ],
      },
    ],
    faq: [
      { q: 'Can I recover a deleted video on my phone?', a: 'Often, yes, if the video is still on your phone. Undeleter checks trash folders, hidden folders and, with Deep Scan, your SD card. Videos that have been overwritten cannot be recovered by any app.' },
      { q: 'Can I watch a video before restoring it?', a: 'Yes. You can play any video in the results first, then restore only the ones you want.' },
      { q: 'Does it recover videos from an SD card?', a: 'Yes. Deep Scan can scan an SD card or USB drive as well as internal storage, once you pick the drive in Android\'s folder picker.' },
    ],
    related: ['photo-recovery', 'deep-scan', 'photo-guard'],
  },
  {
    slug: 'deep-scan',
    name: 'Deep Scan',
    icon: 'deep-scan',
    tone: 'violet',
    card: 'One scan for photos, videos, audio and documents, including renamed files, SD cards and USB drives.',
    title: 'Deep Scan: Recover Deleted Files, Audio and Documents on Android',
    description:
      'Deep Scan recovers deleted photos, videos, audio and documents on Android in one scan, including files with a wrong or missing extension, on internal storage, SD cards and USB drives.',
    h1: 'Deep Scan: every file type in one scan',
    lede: 'When a quick scan is not enough, Deep Scan looks further. It checks photos, videos, audio and documents together, finds files saved under the wrong name, and can include your SD card or a USB drive.',
    shot: 'deep-scan',
    shotAlt: 'Undeleter Deep Scan screen: choose photos, videos, audio and documents, with renamed files and the weekly scan switched on',
    sections: [
      {
        h: 'What Deep Scan adds',
        list: [
          'Photos, videos, audio and documents in a single scan',
          'Files with a missing or wrong extension: Deep Scan opens them to see what they really are',
          'An SD card or USB drive as well as internal storage, in the same scan',
          'An optional weekly scan that tells you when newly deleted photos, videos or audio turn up',
        ],
      },
      {
        h: 'Audio and document recovery',
        p: ['Deep Scan finds voice notes, recordings and music, and documents such as PDF, Word, Excel, PowerPoint and text files, as long as they are still on your storage.'],
      },
      {
        h: 'SD cards and USB drives',
        p: ['Pick the drive in Android\'s folder picker and Undeleter keeps read-only access to it, so it can scan it with your internal storage. You can remove that access at any time in your phone\'s settings.'],
      },
      {
        h: 'How to run a Deep Scan',
        steps: [
          'Open Undeleter and go to the DeepScan tab.',
          'Under Choose what to scan, pick photos, videos, audio, documents or all of them, and whether to include renamed files. Add an SD card or USB drive if you want it scanned too.',
          'Tap Start Deep Scan, then preview what it finds by type.',
        ],
      },
      {
        h: 'Free to scan, Premium to restore',
        p: ['Deep Scan is free to run, so you can see exactly what it finds before you decide. Restoring Deep Scan results is part of Premium. The quick scans for Pictures, Videos, Audio and Documents can restore files on the free version too.'],
      },
    ],
    faq: [
      { q: 'What is the difference between a quick scan and Deep Scan?', a: 'A quick scan looks for one kind of file, such as Pictures or Videos. Deep Scan looks for photos, videos, audio and documents together, opens files with a wrong or missing extension to see what they are, and can include an SD card or USB drive.' },
      { q: 'Can I recover deleted audio and voice notes?', a: 'Yes, if they are still on your storage. Deep Scan finds voice notes, recordings and music files.' },
      { q: 'Is Deep Scan free?', a: 'Running a Deep Scan is free, so you can see what it finds. Restoring Deep Scan results is part of Premium.' },
      { q: 'What does the weekly scan do?', a: 'If you turn it on, Undeleter scans once a week and sends a notification when newly deleted photos, videos or audio turn up. You can turn it off at any time.' },
    ],
    related: ['photo-recovery', 'video-recovery', 'photo-guard'],
  },
  {
    slug: 'photo-guard',
    name: 'Photo Guard',
    icon: 'shield',
    tone: 'teal',
    card: `A private safety copy of every new photo for ${GUARD_FREE} (${GUARD_PREMIUM} with Premium), so a deleted photo can always come back.`,
    title: 'Photo Guard: Never Lose a New Photo on Android',
    description: `Photo Guard keeps a private copy of each new photo on your Android phone for ${GUARD_FREE} (${GUARD_PREMIUM} with Premium), so you can restore it even after it is deleted from your gallery.`,
    h1: 'Photo Guard: never lose a new photo',
    lede: `Recovery works best when there is something left to recover. Turn on Photo Guard and Undeleter keeps a private copy of every new photo, so if it is later deleted from your gallery or another app, you can restore it in seconds.`,
    shot: 'guard',
    shotAlt: 'The Protect tab in Undeleter with Protect new files switched on, so each new photo gets a private copy ready to restore',
    sections: [
      {
        h: 'How Photo Guard works',
        p: ['In the app, Photo Guard lives in the Protect tab, where it is called Protect new files.'],
        list: [
          'Choose the folders to guard, such as your Camera and Screenshots folders',
          'Each new photo in those folders gets a private copy, stored inside the app and hidden from your gallery',
          'Turn on Include videos to protect new videos too (videos use much more space)',
          'If a guarded photo is deleted, Undeleter shows it as safe and you can restore it',
        ],
      },
      {
        h: 'How long copies are kept',
        p: [
          `Copies are kept for ${GUARD_FREE}, or ${GUARD_PREMIUM} with Premium, then removed automatically. Premium also gives Photo Guard more storage space.`,
          'Photo Guard has a storage limit so it never fills your phone. If space runs low it pauses, keeps your existing copies, and starts again by itself once there is room.',
        ],
      },
      {
        h: 'Private by design',
        p: ['Copies stay on your phone. They are not uploaded, they are hidden from your gallery and other apps, and they are left out of device backups and phone transfers. You can delete every copy at any time.'],
      },
      {
        h: 'Try it',
        steps: [
          'Open the Protect tab in Undeleter, turn on Protect new files and choose the folders to guard.',
          'Take a screenshot and wait a few seconds.',
          'Delete the screenshot from your gallery and go back to Undeleter. It shows as safe, ready to restore.',
        ],
      },
    ],
    faq: [
      { q: 'Is Photo Guard a cloud backup?', a: 'No. Copies stay on your phone, hidden from your gallery, and are never uploaded. That also means they do not protect you if the phone itself is lost or reset, so keep a cloud backup for that.' },
      { q: 'How long does Photo Guard keep copies?', a: `${GUARD_FREE} on the free version and ${GUARD_PREMIUM} with Premium. Copies are then removed automatically.` },
      { q: 'Will Photo Guard fill up my storage?', a: 'No. It has a storage limit. If your phone runs low on space it pauses and keeps the copies it already has.' },
    ],
    related: ['photo-recovery', 'deep-scan', 'duplicate-finder'],
  },
  {
    slug: 'duplicate-finder',
    name: 'Duplicate finder',
    icon: 'copy',
    tone: 'violet',
    card: 'Find duplicate photos, videos and files, keep one copy and move the rest to Trash.',
    title: 'Find and Remove Duplicate Photos and Files on Android',
    description:
      'Find duplicate photos, videos and files on Android by comparing their contents, keep the best copy, and move the rest to Undeleter\'s Trash, where you can still restore them.',
    h1: 'Find and remove duplicate photos and files',
    lede: 'Duplicate photos, forwarded videos and files downloaded twice quietly fill up your phone. Undeleter finds them by comparing what is inside each file, marks which copy to keep, and moves the rest to its Trash.',
    shot: 'free-space',
    shotAlt: 'Undeleter Duplicate Files screen grouping identical photos, marking one copy to keep and selecting the extra copies',
    sections: [
      {
        h: 'Finds real duplicates, not just similar names',
        p: ['Undeleter compares files by their contents. It first groups files of the same size, then compares them step by step until only true copies are left, so two different photos with the same name are never matched.'],
      },
      {
        h: 'Keep the right copy',
        p: ['For each group, Undeleter picks which copy to keep, and you review every group before anything is removed.'],
      },
      {
        h: 'Nothing is lost by mistake',
        p: ['Removed duplicates go to Undeleter\'s Trash first. They stay there for 3 to 30 days, as you choose in Settings (7 days by default), so you can restore anything you change your mind about.'],
      },
      {
        h: 'Also in the app: similar photos and big files',
        list: [
          'Similar photos: bursts and near-identical shots grouped so you can keep the best one',
          'Big file cleaner: shows what is taking up your storage',
        ],
      },
    ],
    faq: [
      { q: 'How does Undeleter know two files are duplicates?', a: 'It compares the contents of the files, not their names. Files of the same size are compared step by step until only exact copies are left.' },
      { q: 'Can I undo removing a duplicate?', a: 'Yes. Removed duplicates go to Undeleter\'s Trash and stay there for the period you set (7 days by default), so you can restore them.' },
    ],
    related: ['compress-photos-videos', 'photo-guard', 'deep-scan'],
  },
  {
    slug: 'compress-photos-videos',
    name: 'Photo & video compressor',
    icon: 'compress',
    tone: 'teal',
    card: 'Make big photos and videos smaller to free up space. Your originals are never overwritten.',
    title: 'Compress Photos and Videos on Android to Free Up Space',
    description:
      'Compress large photos and videos on Android to free up storage. Undeleter saves smaller copies, keeps photo details, and never overwrites your originals.',
    h1: 'Compress photos and videos to free up space',
    lede: 'Big photos, old screenshots and long videos take up most of a phone\'s storage. Undeleter shows how much you can save, makes smaller copies, and never overwrites your originals.',
    shot: 'free-space',
    shotAlt: 'Undeleter Duplicate Files screen with the Optimise photos and Optimise videos tools for shrinking big photos and videos',
    sections: [
      {
        h: 'See where the space goes',
        p: ['Undeleter sorts your media into groups such as large photos, old screenshots and downloaded images, and shows how much space each group could free before you start.'],
      },
      {
        h: 'Only what will really get smaller',
        p: ['Photos that are already well compressed are left alone, so you do not lose quality for nothing. Photo details such as the date taken are kept on the new copy.'],
      },
      {
        h: 'Your originals stay safe',
        list: [
          'Smaller copies are saved to Pictures/Undeleter/Optimised',
          'Your originals are never overwritten',
          'If you choose to replace an original, it goes to Undeleter\'s Trash first, where you can still restore it',
        ],
      },
      {
        h: 'Videos in the background',
        p: ['Video compression keeps running if you leave the app, with a notification that shows its progress.'],
      },
    ],
    faq: [
      { q: 'Will compressing photos reduce their quality?', a: 'Compressed copies are smaller, so some detail is traded for space. Undeleter skips photos that are already well compressed, and your originals are never overwritten, so you can compare before you replace anything.' },
      { q: 'Where are compressed photos and videos saved?', a: 'In Pictures/Undeleter/Optimised on your phone.' },
    ],
    related: ['duplicate-finder', 'photo-guard', 'photo-recovery'],
  },
];

/** Smaller features shown on the home page and the features index, without their own page. */
export const EXTRAS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'trash', title: 'Trash', text: 'Files you remove in Undeleter wait in its Trash for 3 to 30 days, as you choose, before they are gone.' },
  { icon: 'folder', title: 'Recovered', text: 'Everything you restore is kept together in one place.' },
  { icon: 'lock', title: 'App lock', text: 'Protect Recovered, Trash and Photo Guard with a PIN or your fingerprint.' },
  { icon: 'storage', title: 'Big file cleaner', text: 'See what is taking up your storage and clear what you no longer need.' },
];

export const featureBySlug = (slug: string) => FEATURES.find((f) => f.slug === slug);

// ---------- FAQ ----------

export interface FaqGroup { title: string; items: FaqItem[] }

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: 'Recovering files',
    items: [
      { q: 'How do I recover deleted photos on Android without root?', a: 'Install Undeleter, tap Pictures and let it scan. It checks trash folders, app folders, hidden files and preview copies, none of which need root. Preview what it finds, select the photos you want and tap Restore.' },
      { q: 'Can I recover deleted videos on my phone?', a: 'Often, yes, if the video is still on your phone. Tap Videos or run a Deep Scan, play the videos it finds, and restore the ones you want.' },
      { q: 'Can Undeleter recover every deleted file?', a: 'No app can. Undeleter can only restore files that are still on your phone or SD card. Once Android reuses the space a file was in, the file is overwritten and cannot be recovered by any app. Scanning soon after deleting gives the best chance.' },
      { q: 'Can it recover files from years ago or after a factory reset?', a: 'Very unlikely. Over time, and after a reset, the space old files used is almost always overwritten. Undeleter is most useful for recently deleted files, and Photo Guard protects new photos from now on.' },
      { q: 'Why are some recovered photos lower resolution?', a: 'When the original is gone, Undeleter may still find the smaller copy your phone saved for previews. Each result shows its resolution and size, so you know before you restore it.' },
      { q: 'Where do recovered files go?', a: 'Back onto your phone, kept together in Recovered, which you can open from the app.' },
      { q: 'Does it work with SD cards?', a: 'Yes. Deep Scan can include an SD card or USB drive once you pick it in Android\'s folder picker. Deep Scan is free to run; restoring its results is part of Premium.' },
      { q: 'Can it recover deleted messages or contacts?', a: 'No. Undeleter recovers files: photos, videos, audio and documents. It does not recover chat messages, contacts or call logs.' },
    ],
  },
  {
    title: 'Privacy and safety',
    items: [
      { q: 'Do my files leave my phone?', a: 'No. Scanning, recovery, Photo Guard and every other feature run on your phone. Your files are never uploaded, and Undeleter needs no account.' },
      { q: 'Why does Undeleter need All files access?', a: 'To look through your storage for recoverable, hidden, duplicate and large files, and to save the files you restore. Android only offers this permission as all or nothing. You can withdraw it at any time in your phone\'s settings.' },
      { q: 'Does Undeleter work without the internet?', a: 'Yes. Every feature works offline. The internet is only used for ads and subscriptions.' },
      { q: 'Can I lock the app?', a: 'Yes. App lock protects Recovered, Trash and Photo Guard with a PIN or your fingerprint.' },
    ],
  },
  {
    title: 'Price, ads and Premium',
    items: [
      { q: 'Is Undeleter free?', a: 'Undeleter is free to download and scan. You can restore files from the quick scans after a short ad, or choose Premium for unlimited restores, restoring Deep Scan results, and no ads.' },
      { q: 'What does Premium add?', a: `Unlimited restores, restoring Deep Scan results, no ads, and Photo Guard copies kept for ${GUARD_PREMIUM} instead of ${GUARD_FREE}, with more space. Premium is an optional weekly, monthly or yearly subscription.` },
      { q: 'How do I cancel Premium?', a: 'In the Google Play Store, under Payments & subscriptions, then Subscriptions. Premium stays active until the end of the period you paid for. Uninstalling the app does not cancel a subscription.' },
    ],
  },
];

export const HOME_FAQ: FaqItem[] = [
  FAQ_GROUPS[0].items[0],
  FAQ_GROUPS[0].items[1],
  FAQ_GROUPS[0].items[2],
  FAQ_GROUPS[1].items[0],
  FAQ_GROUPS[2].items[0],
  FAQ_GROUPS[0].items[7],
];

export const CONTACT_EMAIL = 'appssupertech@gmail.com';
