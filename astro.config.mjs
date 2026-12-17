// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL and BASE_PATH let the same code build for undeleter.app (the default)
// or for a temporary preview such as https://<org>.github.io/undeleter-website.
const site = process.env.SITE_URL || 'https://undeleter.app';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
