// English text for every page except the guides' bodies (src/pages/guides/*.astro) and the legal pages.
// Every other language file has exactly this shape (type Dict). Claims must match the app; see src/lib/content.ts.
// Rich text (…Html) may hold <strong>, <a href="@/path/"> (a link to that page in the same language) and lists.

import { SITE } from '../lib/site';
import type { FaqItem } from '../lib/schema';

const FREE = SITE.photoGuardDaysFree;
const PREM = SITE.photoGuardDaysPremium;

export interface Section { h: string; p?: string[]; list?: string[]; steps?: string[] }
export interface FeatureText {
  name: string; card: string; title: string; description: string; h1: string; lede: string;
  shotAlt: string; sections: Section[]; faq: FaqItem[];
}
export interface GuideText { title: string; h1: string; description: string; card: string }

const en = {
  defaultDescription:
    'Recover deleted photos, videos, audio and documents on Android. No root, no account, and your files never leave your phone.',

  ui: {
    skip: 'Skip to content',
    homeAria: 'Undeleter home',
    menu: 'Menu',
    mainNav: 'Main',
    darkTheme: 'Dark theme',
    nav: { features: 'Features', guides: 'Guides', how: 'How it works', faq: 'FAQ' },
    getOnPlay: 'Get it on Google Play',
    install: 'Install',
    stickyLine: 'Free on Google Play · No root',
    home: 'Home',
    learnMore: 'Learn more',
    learnMoreAbout: (x: string) => ` about ${x}`,
    faqHeading: 'Frequently asked questions',
    footerBlurb: 'Recover deleted photos, videos, audio and documents on Android. No root, no account, and your files stay on your phone.',
    explore: 'Explore',
    about: 'About',
    privacy: 'Privacy policy',
    terms: 'Terms',
    contact: 'Contact',
    language: 'Language',
    /** Shown after links to pages that exist only in English. Empty in English. */
    inEnglish: '',
    trademarks: 'Google Play is a trademark of Google LLC. Android is a trademark of Google LLC.',
    ctaHeading: 'Deleted something just now? Scan before it gets overwritten.',
    ctaText: 'The sooner you scan, the better the chance. Undeleter is free to download and scan, works without root and keeps your files on your phone.',
    guideCtaHeading: 'Scan your phone with Undeleter',
    guideCtaText: 'Free to download and scan. No root, no account, and your files never leave your phone.',
    minRead: (n: number) => `${n} min read`,
    updated: 'Updated',
    byTeam: `By the ${SITE.name} team`,
    quickAnswer: 'Quick answer',
    onThisPage: 'On this page',
    alsoAsk: 'Questions people also ask',
    relatedGuides: 'Related guides',
    breadcrumb: 'Breadcrumb',
  },

  content: {
    trust: [
      { label: 'No root', text: 'Works on Android 7 and later without rooting your phone.' },
      { label: 'Works offline', text: 'Scanning and recovery run on your phone, even with the internet off.' },
      { label: 'No account', text: 'Nothing to sign up for. Your files are never uploaded.' },
      { label: 'Preview first', text: 'See every file before you restore it, and restore only what you want.' },
    ],
    how: [
      { title: 'Scan', text: 'Choose Pictures, Videos, Audio or Documents, or run a Deep Scan of everything at once.' },
      { title: 'Preview', text: 'Browse what Undeleter found. Search, sort and filter the results, and open any file to check it.' },
      { title: 'Restore', text: 'Select the files you want and tap Restore. They are saved back to your phone, together in Recovered.' },
    ],
    fileTypes: [
      { label: 'Photos', formats: 'JPG, PNG, HEIC, WebP and more' },
      { label: 'Videos', formats: 'MP4, MOV, 3GP, MKV and more' },
      { label: 'Audio', formats: 'Voice notes, recordings and music' },
      { label: 'Documents', formats: 'PDF, Word, Excel, PowerPoint and text files' },
    ],
    extras: [
      { title: 'Trash', text: 'Files you remove in Undeleter wait in its Trash for 3 to 30 days, as you choose, before they are gone.' },
      { title: 'Recovered', text: 'Everything you restore is kept together in one place.' },
      { title: 'App lock', text: 'Protect Recovered, Trash and Photo Guard with a PIN or your fingerprint.' },
      { title: 'Big file cleaner', text: 'See what is taking up your storage and clear what you no longer need.' },
    ],
    features: {
      'photo-recovery': {
        name: 'Photo recovery',
        card: 'Find deleted photos in trash folders, app folders and hidden places, and restore them to your gallery.',
        title: 'Recover Deleted Photos on Android Without Root',
        description: 'Recover deleted photos on Android without root. Undeleter checks trash folders, app folders and hidden files, lets you preview every photo, then restores the ones you pick.',
        h1: 'Recover deleted photos on Android',
        lede: 'Deleted a photo by mistake? Undeleter looks where deleted photos are often left behind, shows you what it finds, and restores only the photos you choose. No root and no account.',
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
          { h: 'Photo formats', p: ['JPG, PNG, HEIC, WebP and other common image formats, including screenshots and photos saved from messaging apps.'] },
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
              `To make sure you never lose a new photo again, turn on Photo Guard: it keeps a private copy of each new photo for ${FREE} days (${PREM} days with Premium).`,
            ],
          },
        ],
        faq: [
          { q: 'Can I recover deleted photos on Android without root?', a: 'Yes. Undeleter does not need root. It looks for deleted photos in trash folders, app folders, hidden files and preview copies that a normal app is allowed to read.' },
          { q: 'Why is a recovered photo smaller than the original?', a: 'When the original photo is gone, Undeleter can sometimes find only the smaller copy your phone saved for previews. Each result shows its resolution and size, so you can see what you are getting before you restore it.' },
          { q: 'Where are recovered photos saved?', a: 'Back on your phone, in a Recovered folder that you can open from the app and from your gallery.' },
        ],
      },
      'video-recovery': {
        name: 'Video recovery',
        card: 'Find deleted and hidden videos, play them first, and restore the clips you need.',
        title: 'Recover Deleted Videos on Android',
        description: 'Recover deleted videos on Android without root. Undeleter finds deleted and hidden MP4, MOV, 3GP and MKV videos, lets you play them first, and restores the ones you choose.',
        h1: 'Recover deleted videos on Android',
        lede: 'Undeleter looks for deleted and hidden videos on your phone and SD card, lets you play each one before you restore it, and saves the clips you pick back to your phone.',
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
          { h: 'Play before you restore', p: ['Open any video in the results to watch it first. Restore only the clips you want; they are saved back to your phone and kept together in Recovered.'] },
          { h: 'Video formats', p: ['MP4, MOV, 3GP, MKV and other common video formats.'] },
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
      },
      'deep-scan': {
        name: 'Deep Scan',
        card: 'One scan for photos, videos, audio and documents, including renamed files, SD cards and USB drives.',
        title: 'Deep Scan: Recover Deleted Files, Audio and Documents on Android',
        description: 'Deep Scan recovers deleted photos, videos, audio and documents on Android in one scan, including files with a wrong or missing extension, on internal storage, SD cards and USB drives.',
        h1: 'Deep Scan: every file type in one scan',
        lede: 'When a quick scan is not enough, Deep Scan looks further. It checks photos, videos, audio and documents together, finds files saved under the wrong name, and can include your SD card or a USB drive.',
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
          { h: 'Audio and document recovery', p: ['Deep Scan finds voice notes, recordings and music, and documents such as PDF, Word, Excel, PowerPoint and text files, as long as they are still on your storage.'] },
          { h: 'SD cards and USB drives', p: ['Pick the drive in Android\'s folder picker and Undeleter keeps read-only access to it, so it can scan it with your internal storage. You can remove that access at any time in your phone\'s settings.'] },
          {
            h: 'How to run a Deep Scan',
            steps: [
              'Open Undeleter and go to the DeepScan tab.',
              'Under Choose what to scan, pick photos, videos, audio, documents or all of them, and whether to include renamed files. Add an SD card or USB drive if you want it scanned too.',
              'Tap Start Deep Scan, then preview what it finds by type.',
            ],
          },
          { h: 'Free to scan, Premium to restore', p: ['Deep Scan is free to run, so you can see exactly what it finds before you decide. Restoring Deep Scan results is part of Premium. The quick scans for Pictures, Videos, Audio and Documents can restore files on the free version too.'] },
        ],
        faq: [
          { q: 'What is the difference between a quick scan and Deep Scan?', a: 'A quick scan looks for one kind of file, such as Pictures or Videos. Deep Scan looks for photos, videos, audio and documents together, opens files with a wrong or missing extension to see what they are, and can include an SD card or USB drive.' },
          { q: 'Can I recover deleted audio and voice notes?', a: 'Yes, if they are still on your storage. Deep Scan finds voice notes, recordings and music files.' },
          { q: 'Is Deep Scan free?', a: 'Running a Deep Scan is free, so you can see what it finds. Restoring Deep Scan results is part of Premium.' },
          { q: 'What does the weekly scan do?', a: 'If you turn it on, Undeleter scans once a week and sends a notification when newly deleted photos, videos or audio turn up. You can turn it off at any time.' },
        ],
      },
      'photo-guard': {
        name: 'Photo Guard',
        card: `A private safety copy of every new photo for ${FREE} days (${PREM} days with Premium), so a deleted photo can always come back.`,
        title: 'Photo Guard: Never Lose a New Photo on Android',
        description: `Photo Guard keeps a private copy of each new photo on your Android phone for ${FREE} days (${PREM} days with Premium), so you can restore it even after it is deleted from your gallery.`,
        h1: 'Photo Guard: never lose a new photo',
        lede: 'Recovery works best when there is something left to recover. Turn on Photo Guard and Undeleter keeps a private copy of every new photo, so if it is later deleted from your gallery or another app, you can restore it in seconds.',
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
              `Copies are kept for ${FREE} days, or ${PREM} days with Premium, then removed automatically. Premium also gives Photo Guard more storage space.`,
              'Photo Guard has a storage limit so it never fills your phone. If space runs low it pauses, keeps your existing copies, and starts again by itself once there is room.',
            ],
          },
          { h: 'Private by design', p: ['Copies stay on your phone. They are not uploaded, they are hidden from your gallery and other apps, and they are left out of device backups and phone transfers. You can delete every copy at any time.'] },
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
          { q: 'How long does Photo Guard keep copies?', a: `${FREE} days on the free version and ${PREM} days with Premium. Copies are then removed automatically.` },
          { q: 'Will Photo Guard fill up my storage?', a: 'No. It has a storage limit. If your phone runs low on space it pauses and keeps the copies it already has.' },
        ],
      },
      'duplicate-finder': {
        name: 'Duplicate finder',
        card: 'Find duplicate photos, videos and files, keep one copy and move the rest to Trash.',
        title: 'Find and Remove Duplicate Photos and Files on Android',
        description: 'Find duplicate photos, videos and files on Android by comparing their contents, keep the best copy, and move the rest to Undeleter\'s Trash, where you can still restore them.',
        h1: 'Find and remove duplicate photos and files',
        lede: 'Duplicate photos, forwarded videos and files downloaded twice quietly fill up your phone. Undeleter finds them by comparing what is inside each file, marks which copy to keep, and moves the rest to its Trash.',
        shotAlt: 'Undeleter Duplicate Files screen grouping identical photos, marking one copy to keep and selecting the extra copies',
        sections: [
          { h: 'Finds real duplicates, not just similar names', p: ['Undeleter compares files by their contents. It first groups files of the same size, then compares them step by step until only true copies are left, so two different photos with the same name are never matched.'] },
          { h: 'Keep the right copy', p: ['For each group, Undeleter picks which copy to keep, and you review every group before anything is removed.'] },
          { h: 'Nothing is lost by mistake', p: ['Removed duplicates go to Undeleter\'s Trash first. They stay there for 3 to 30 days, as you choose in Settings (7 days by default), so you can restore anything you change your mind about.'] },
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
      },
      'compress-photos-videos': {
        name: 'Photo & video compressor',
        card: 'Make big photos and videos smaller to free up space. Your originals are never overwritten.',
        title: 'Compress Photos and Videos on Android to Free Up Space',
        description: 'Compress large photos and videos on Android to free up storage. Undeleter saves smaller copies, keeps photo details, and never overwrites your originals.',
        h1: 'Compress photos and videos to free up space',
        lede: 'Big photos, old screenshots and long videos take up most of a phone\'s storage. Undeleter shows how much you can save, makes smaller copies, and never overwrites your originals.',
        shotAlt: 'Undeleter Duplicate Files screen with the Optimise photos and Optimise videos tools for shrinking big photos and videos',
        sections: [
          { h: 'See where the space goes', p: ['Undeleter sorts your media into groups such as large photos, old screenshots and downloaded images, and shows how much space each group could free before you start.'] },
          { h: 'Only what will really get smaller', p: ['Photos that are already well compressed are left alone, so you do not lose quality for nothing. Photo details such as the date taken are kept on the new copy.'] },
          {
            h: 'Your originals stay safe',
            list: [
              'Smaller copies are saved to Pictures/Undeleter/Optimised',
              'Your originals are never overwritten',
              'If you choose to replace an original, it goes to Undeleter\'s Trash first, where you can still restore it',
            ],
          },
          { h: 'Videos in the background', p: ['Video compression keeps running if you leave the app, with a notification that shows its progress.'] },
        ],
        faq: [
          { q: 'Will compressing photos reduce their quality?', a: 'Compressed copies are smaller, so some detail is traded for space. Undeleter skips photos that are already well compressed, and your originals are never overwritten, so you can compare before you replace anything.' },
          { q: 'Where are compressed photos and videos saved?', a: 'In Pictures/Undeleter/Optimised on your phone.' },
        ],
      },
    } as Record<string, FeatureText>,
    faqGroups: [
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
          { q: 'What does Premium add?', a: `Unlimited restores, restoring Deep Scan results, no ads, and Photo Guard copies kept for ${PREM} days instead of ${FREE} days, with more space. Premium is an optional weekly, monthly or yearly subscription.` },
          { q: 'How do I cancel Premium?', a: 'In the Google Play Store, under Payments & subscriptions, then Subscriptions. Premium stays active until the end of the period you paid for. Uninstalling the app does not cancel a subscription.' },
        ],
      },
    ],
  },

  pages: {
    home: {
      title: 'Undeleter: Recover Deleted Photos, Videos & Files on Android',
      description: 'Recover deleted photos, videos, audio and documents on Android without root. Preview before you restore, protect new photos with Photo Guard, and free up space. Files never leave your phone.',
      eyebrow: 'Photo, video and file recovery for Android',
      h1: 'Recover deleted photos, videos and files on Android',
      lede: 'Deleted something by mistake? Undeleter scans your phone, shows you what it finds and restores only what you choose. No root, no account, and your files never leave your phone.',
      howLink: 'How it works',
      highlightsLabel: 'Highlights',
      highlights: ['No root', 'Works offline', 'No account', 'Android 7+'],
      heroAlt: 'Undeleter home screen with Pictures, Videos, Audio and Documents to recover, and a message that 12 photos were restored',
      bannerAlt: 'Undeleter: recover deleted photos and videos. 250,000+ users trust Undeleter; 4 in 1 for photos, videos, audio and documents; no root needed, nothing uploaded, works offline, restore from Trash',
      howEyebrow: 'How it works',
      howH2: 'Three steps to get your files back',
      featuresEyebrow: 'Features',
      featuresH2: 'Recover, protect and clean up in one app',
      showcase: [
        {
          eyebrow: 'Deep Scan',
          title: 'Looks further when a quick scan is not enough',
          text: 'Deep Scan checks photos, videos, audio and documents in one pass, opens files saved under the wrong name, and can include an SD card or USB drive. It is free to run; restoring its results is part of Premium.',
          points: ['Every file type in one scan', 'Finds renamed files and files with no extension', 'Optional weekly scan for newly deleted files'],
          alt: 'Undeleter Deep Scan: choose photos, videos, audio and documents, with renamed files included',
        },
        {
          eyebrow: 'Photo Guard',
          title: 'A private safety copy of every new photo',
          text: `Turn on Photo Guard and every new photo gets a private copy for ${FREE} days (${PREM} days with Premium). If it is deleted later, you can restore it in seconds.`,
          points: ['Choose the folders to guard', 'Copies stay on your phone, hidden from your gallery', 'Pauses by itself when space runs low'],
          alt: 'The Protect tab with Protect new files switched on, keeping a private copy of each new photo',
        },
        {
          eyebrow: 'Free up space',
          title: 'Shrink big photos and videos, keep your originals',
          text: 'See how much space large photos, old screenshots and downloads take, make smaller copies, and remove duplicates. Originals are never overwritten.',
          points: ['Compress photos and videos', 'Find duplicate files', 'Removed files wait in Trash before they are gone'],
          alt: 'Undeleter Duplicate Files grouping identical photos, with the Optimise photos and Optimise videos tools',
        },
      ],
      typesEyebrow: 'What it recovers',
      typesH2: 'Photos, videos, audio and documents',
      goodToKnow: 'Good to know',
      soonH2: 'Why scanning soon matters',
      soonP: 'When you delete a file, Android marks its space as free but does not wipe it straight away. Until something new is saved there, the file can often still be found. Once the space is reused, the file is overwritten and no app can recover it.',
      soonPoints: ['Scan as soon as you can after deleting', 'Avoid taking new photos or videos until you have scanned', 'Turn on Photo Guard so new photos can always be restored'],
      soonLink: 'What Undeleter can and can\'t recover',
      privacyEyebrow: 'Private by design',
      privacyH2: 'Your files stay on your phone',
      privacyP: 'Undeleter has no servers that receive your files. Everything happens on your device.',
      allQuestions: 'All questions',
    },
    how: {
      title: 'How Undeleter Recovers Deleted Files (and What It Can\'t Recover)',
      description: 'How Undeleter finds and restores deleted photos, videos and files on Android without root, why overwritten files can\'t come back, and how your privacy is protected.',
      h1: 'How Undeleter recovers deleted files',
      lede: 'What happens when you delete a file, where Undeleter looks, and an honest look at what can and can\'t be recovered.',
      shotAlt: 'Undeleter Smart Image Restore showing deleted photos found in trash folders and app folders, ready to restore',
      bodyHtml: `
<h2>What happens when you delete a file</h2>
<p>Deleting a file usually does not wipe it straight away. Often it is moved to a trash folder first, either Android's own or one kept by the app you deleted it from. Even after that, Android simply marks the space as free. The file's data stays there until something new is written over it.</p>
<p>That is why recently deleted files are much easier to recover than old ones, and why it helps to scan before you take new photos or install updates.</p>
<h2>Where Undeleter looks</h2>
<p>A scan goes through five stages, and you can see each one on screen:</p>
<ol>
<li><strong>Reading system trash.</strong> Android 11 and later keep recently deleted files in a system trash for a while. Undeleter reads it first.</li>
<li><strong>Searching trash folders.</strong> Gallery, file manager and other apps often keep their own recycle bins on your storage.</li>
<li><strong>Indexing your gallery.</strong> Undeleter compares what is in those places with what is still in your gallery.</li>
<li><strong>Looking for hidden media.</strong> Hidden files and folders, and the smaller preview copies your phone saves.</li>
<li><strong>Checking what was found.</strong> Undeleter checks the results before showing them to you.</li>
</ol>
<p>Deep Scan goes further: it looks for audio and documents too, opens files with a wrong or missing extension to see what they really are, and can include an SD card or USB drive.</p>
<h2>Scan, preview, restore</h2>
<ol>
<li><strong>Scan.</strong> Choose Pictures, Videos, Audio or Documents, or run a Deep Scan of everything at once.</li>
<li><strong>Preview.</strong> Browse what Undeleter found. Search, sort and filter the results, and open any file to check it.</li>
<li><strong>Restore.</strong> Select the files you want and tap Restore. They are saved back to your phone, together in Recovered.</li>
</ol>
<h2>What Undeleter can't recover</h2>
<p>We would rather be clear about this than promise too much:</p>
<ul>
<li><strong>Overwritten files.</strong> Once Android reuses a file's space, the file is gone for every app, including ours.</li>
<li><strong>Files from long ago or after a factory reset.</strong> In almost every case that space has been reused.</li>
<li><strong>Messages, contacts and call logs.</strong> Undeleter recovers files: photos, videos, audio and documents.</li>
<li><strong>Files that were only in the cloud.</strong> Check your cloud service's own trash or bin for those.</li>
</ul>
<p>If a scan finds nothing, it usually means the file has already been overwritten. To make sure it never happens again with new photos, turn on <a href="@/features/photo-guard/">Photo Guard</a>.</p>
<h2>Your privacy</h2>
<ul>
<li>Every feature runs on your phone and works offline. Your files are never uploaded, and there are no servers that receive them.</li>
<li>Undeleter asks for <strong>All files access</strong> so it can look through your storage and save restored files. Android only offers this permission as all or nothing; you can withdraw it at any time in your phone's settings.</li>
<li>No account and no root are needed.</li>
<li>The internet is used only for ads in the free version and for subscriptions.</li>
</ul>
<p>The full details are in the <a href="@/privacy-policy/">privacy policy</a>.</p>
<h2>Free and Premium</h2>
<p>Undeleter is free to download and scan. You can restore files after a short ad, or choose Premium for unlimited restores, no ads, and Photo Guard copies kept for ${PREM} days instead of ${FREE}. Restoring Deep Scan results is also part of Premium; Deep Scan itself is free to run. Premium is an optional subscription that renews automatically and can be cancelled at any time in Google Play.</p>`,
      tipHtml: 'Tip: before you scan, check your gallery\'s <strong class="text-text">Recently deleted</strong> or <strong class="text-text">Trash</strong> album and your cloud service\'s bin. If the file is there, you can put it back in one tap.',
    },
    faq: {
      title: 'Undeleter FAQ: Recovering Deleted Photos, Videos and Files',
      description: 'Answers about recovering deleted photos and videos on Android with Undeleter: root, SD cards, what can\'t be recovered, privacy, permissions, ads and Premium.',
      h1: 'Frequently asked questions',
      crumb: 'FAQ',
      askPrefix: 'Can\'t find your answer? Email',
    },
    contact: {
      title: 'Contact Undeleter Support',
      description: 'Questions, bug reports or feedback about the Undeleter app? Email the Undeleter team at MobiSaving Technologies.',
      h1: 'Contact us',
      crumb: 'Contact',
      lede: 'Questions, found a bug, or have an idea? Email the Undeleter team.',
      email: 'Email',
      mailSubject: 'Undeleter',
      publisher: 'Publisher',
      refund: 'For a subscription refund or cancellation, use Google Play: Payments & subscriptions, then Subscriptions. Payments are handled by Google, so they can act on it faster than we can.',
      problemH2: 'Reporting a problem?',
      helps: 'It helps a lot if you include:',
      tips: ['Your phone model and Android version', 'Which screen or feature you were using', 'What you expected, and what happened instead', 'A screenshot, if you can'],
      dontSend: 'Please don\'t send us the files you are trying to recover. Undeleter works on your phone, and we never need your files to help.',
      moreHtml: 'Many questions are answered in the <a href="@/faq/">FAQ</a> and on <a href="@/how-it-works/">How it works</a>.',
    },
    features: {
      title: 'Features: Photo, Video and File Recovery for Android',
      description: 'Everything in Undeleter: photo and video recovery, Deep Scan for audio and documents, Photo Guard, duplicate finder, photo and video compressor, Trash and app lock.',
      h1: 'Everything Undeleter does',
      lede: 'Recover deleted photos, videos, audio and documents, protect new photos before they are lost, and free up space without risking your originals.',
      recover: 'Recover and protect',
      freeUp: 'Free up space',
      also: 'Also in the app',
      fileTypes: 'File types',
    },
    feature: {
      tryIt: (name: string) => `Try ${name.toLowerCase()} on your phone. Free to download and scan.`,
      stepGuides: 'Step-by-step guides',
      commonQ: (name: string) => `${name}: common questions`,
      more: 'More in Undeleter',
    },
    guides: {
      title: 'Android Recovery Guides: Photos, Videos and Files',
      description: 'Step-by-step guides to recovering deleted photos, videos, audio and documents on Android phones, including Samsung Galaxy, with the free steps to try first.',
      h1: 'Recovery guides',
      lede: 'Honest, step-by-step help for getting deleted photos, videos and files back on Android. Every guide starts with the free steps, because the file you lost may still be in a trash folder.',
    },
  },

  guides: {
    'recover-deleted-photos-android-no-root': {
      title: 'Recover Deleted Photos on Android Without Root',
      h1: 'How to recover deleted photos on Android without root',
      description: 'Step-by-step: check your trash folders first, then scan your phone for deleted photos without root. What works, what does not, and how to never lose a photo again.',
      card: 'The free places to check first, then how to scan your phone for deleted photos, no root needed.',
    },
    'recover-deleted-videos-android': {
      title: 'How to Recover Deleted Videos on Android',
      h1: 'How to recover deleted videos on Android',
      description: 'Deleted a video on your Android phone? Check these trash folders first, then scan for deleted and hidden videos. Why videos get overwritten fast, and what to do right now.',
      card: 'Videos get overwritten faster than photos. What to do right away, and how to get them back.',
    },
    'recover-deleted-files-and-media-android': {
      title: 'Recover Deleted Files and Documents on Android',
      h1: 'How to recover deleted files, audio and documents on Android',
      description: 'Recover deleted documents, voice notes and other files on Android: where deleted files go, which trash to check, and how to find files saved under the wrong name.',
      card: 'Documents, voice notes, music and other files: where they go when deleted, and how to find them.',
    },
    'check-recently-deleted-first': {
      title: 'Deleted a Photo? Check These Android Trash Folders',
      h1: 'Deleted a photo by mistake? Check these trash folders first',
      description: 'Before you install anything, check the Recently deleted, Trash and Recycle bin folders on your Android phone. Where each one is, and how long it keeps your files.',
      card: 'Most deleted photos are still in a trash folder. Where to look on Android, in two minutes.',
    },
    'recover-deleted-photos-samsung': {
      title: 'Recover Deleted Photos on Samsung Galaxy',
      h1: 'How to recover deleted photos on a Samsung Galaxy phone',
      description: 'Recover deleted photos on Samsung Galaxy: the Gallery Recycle bin, My Files trash, OneDrive and Google Photos, then how to scan the phone when the bins are empty.',
      card: 'Gallery Recycle bin, My Files, OneDrive and Google Photos, then a scan when the bins are empty.',
    },
  } as Record<string, GuideText>,
};

export type Dict = typeof en;
export default en;
