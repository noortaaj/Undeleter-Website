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

Pre-launch checks passed on 17 December 2026 (Lighthouse, mobile, built with `PUBLIC_LAUNCHED=true`):
100 performance, 100 accessibility, 100 best practices and 100 SEO on the home, feature, guide, FAQ and privacy pages.
No sideways scrolling at 1.3x or 2x text on any page at 360px wide. Keyboard: skip link, focus rings, FAQ and menu all work.

### A. Put the code on GitHub (once)

1. Done: the code lives at `https://github.com/noortaaj/Undeleter-Website` (branch `main`, pushed 17 December 2026).
   The repository is **private**. On a free GitHub plan, Pages only works for public repositories, so either make it
   public (Settings > General > Danger Zone > Change visibility) or use a paid plan.
2. Push changes with `git push` as usual.
3. Repository **Settings > Pages > Build and deployment > Source: GitHub Actions**.
   The workflow in `.github/workflows/deploy.yml` runs on every push to `main`.

Optional preview before the domain exists: set repository variables (Settings > Secrets and variables > Actions > Variables)
`SITE_URL=https://noortaaj.github.io` and `BASE_PATH=/Undeleter-Website` (the path is case-sensitive), then re-run the workflow.
The site stays noindex while `PUBLIC_LAUNCHED` is unset. Delete both variables once the domain is connected.

### B. Connect undeleter.app

1. Buy `undeleter.app` at any registrar. (.app requires HTTPS; GitHub Pages provides the certificate.)
2. GitHub: your account **Settings > Pages > Verified domains**, add `undeleter.app` and create the TXT record it shows.
   This stops anyone else claiming the domain on GitHub Pages.
3. DNS at the registrar, for the apex `undeleter.app`:
   - A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - AAAA: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - CNAME `www` to `noortaaj.github.io`
4. Repository **Settings > Pages > Custom domain**: `undeleter.app`. Wait for the DNS check, then tick **Enforce HTTPS**.
5. Open `https://undeleter.app/app-ads.txt` and check it shows the AdMob line.

### C. Go live

1. Set the repository variable `PUBLIC_LAUNCHED=true` and re-run the deploy. Check that a page's source shows
   `<meta name="robots" content="index, follow…">` and that `https://undeleter.app/robots.txt` allows crawling.
2. Analytics: create a free Umami Cloud site for `undeleter.app`, put its website id in the variable `PUBLIC_UMAMI_ID`,
   and re-run the deploy. (Privacy policy section 12 describes Umami, so do this step or edit that section.)
3. Google Search Console: add a **Domain** property for `undeleter.app`, verify it with the DNS TXT record, and submit
   `https://undeleter.app/sitemap-index.xml`. Bing Webmaster Tools: import the site from Search Console.
4. Test the home page and one guide in Google's Rich Results Test now that the site is public.
5. **Only after B5:** Play Console > Store presence > Store settings > Website: `https://undeleter.app`.
   AdMob reads `app-ads.txt` from that website, so it must already be live there.
6. Privacy policy: in the next app update, point the app (`AppConstants.kt`) and Play Console (App content > Privacy policy)
   to `https://undeleter.app/privacy-policy/`. Keep the Blogspot copy until that update is out.

### D. After launch

- Weekly for the first month: Search Console (pages indexed, queries) and Play Console Acquisition reports (Tracked channels, UTM).
- Add 2-4 guides a month (see `src/lib/guides.ts`). Update a guide's `updated` date whenever its steps change.

## Rules for content

- Lead with "recover"; "undelete" is a secondary word.
- Never promise recovery of permanently deleted, overwritten or formatted data.
- No competitor names, no WhatsApp or other app brands, no "#1"/"best".
- Photo Guard: 7 days free, 30 days with Premium.
- FAQ markup answers must match the visible answers word for word (the Faq component does this).

## Google Play badge

The button uses a neutral download icon. To use Google's official "Get it on Google Play" badge, download it from
Google's badge generator, put it in `src/assets/`, and follow Google's badge guidelines (no recolouring, minimum size).
