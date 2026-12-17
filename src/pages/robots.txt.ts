import type { APIRoute } from 'astro';
import { LAUNCHED } from '../lib/site';

// Before launch, ask crawlers to stay away entirely (pages also carry noindex).
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL;
  const sitemap = new URL(`${base.replace(/\/$/, '')}/sitemap-index.xml`, site).toString();
  const body = LAUNCHED
    ? `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
