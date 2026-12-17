# undeleter.app

Marketing and guide site for the Android app **Undeleter Recover Files & Data** (MobiSaving Technologies).
Static site: Astro + Tailwind CSS, deployed to GitHub Pages.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/
npm run preview   # serve dist/
```

## Layout

```
src/
  lib/site.ts        App facts, nav, launch switch, analytics id. Change facts here only.
  lib/urls.ts        url() for links, playLink() for every Google Play link.
  lib/schema.ts      schema.org JSON-LD builders.
  styles/global.css  Design tokens (from the app's colour resources), light and dark.
  layouts/BaseLayout.astro
  components/        BaseHead, Header, Footer, PlayButton, StickyCta, Faq, Breadcrumbs, JsonLd, Analytics
  pages/             One file per page. robots.txt is generated; the sitemap comes from @astrojs/sitemap.
public/              app-ads.txt, icons, social image. Copied as-is.
```

## Google Play links and tracking

Never hard-code a Play link. Use `<PlayButton campaign="<page-slug>" placement="hero" />` or `playLink()`.
Each link carries `utm_source=website`, `utm_medium=organic`, `utm_campaign=<page>`, `utm_content=<placement>`
and the same values URL-encoded in `referrer`.

Where the numbers show up:

| Question | Where |
|---|---|
| How many people reached the Play listing from each page | Play Console > Grow users > Acquisition reports, Tracked channels (UTM) |
| How many clicked the Play button, per page and placement | Umami, event `play-click` |
| Visitors, top pages, where they came from | Umami |
| Searches and positions in Google | Google Search Console |

Use Bitly only for links shared off the site (YouTube, TikTok, Reddit). Point those at `playLink({ campaign: 'youtube-…', medium: 'video', source: 'youtube' })` or at a guide page.

## Launch checklist (undeleter.app)

1. Buy `undeleter.app`. Point it at GitHub Pages (Settings > Pages > Custom domain; A records to GitHub's Pages IPs, or ALIAS/ANAME). Turn on "Enforce HTTPS" (.app requires HTTPS anyway).
2. Open `https://undeleter.app/app-ads.txt` and check it shows the AdMob line.
3. Set repository variable `PUBLIC_LAUNCHED=true` (and `PUBLIC_UMAMI_ID` once Umami is set up), then re-run the deploy.
4. Google Search Console: add the domain property, verify via DNS, submit `https://undeleter.app/sitemap-index.xml`. Same in Bing Webmaster Tools.
5. Only after step 2: change the website in Play Console's store listing to `https://undeleter.app`.
6. If the privacy policy moves here, update its link in the app (`AppConstants.kt`) and in Play Console.

## Rules for content

- Lead with "recover"; "undelete" is a secondary word.
- Never promise recovery of permanently deleted, overwritten or formatted data.
- No competitor names, no WhatsApp or other app brands, no "#1"/"best".
- Photo Guard: 7 days free, 30 days with Premium.
- FAQ markup answers must match the visible answers word for word (the Faq component does this).

## Google Play badge

The button uses a neutral download icon. To use Google's official "Get it on Google Play" badge, download it from
Google's badge generator, put it in `src/assets/`, and follow Google's badge guidelines (no recolouring, minimum size).
