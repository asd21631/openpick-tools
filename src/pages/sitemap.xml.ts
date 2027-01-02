import type { APIRoute } from 'astro';
import { TOOL_PRESETS, type Locale } from '../data/presets';
import { GUIDES } from '../data/guides';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://example.com').replace(/\/$/, '');
  const locales: Locale[] = ['en', 'ko'];

  const urls: string[] = [
    `${base}/en/obs/pastel-stream/`,
    `${base}/en/obs/timer-reset/`,
    `${base}/en/obs/coding-session/`,
    `${base}/en/obs/obs-accent/`,
    `${base}/en/obs/ending-handle/`,
    `${base}/en/obs/study-setup/`,
    `${base}/en/obs/brb-message/`,
    `${base}/en/obs/study-pacing/`,
    `${base}/en/obs/starting-countdown/`,
    `${base}/en/obs/study-timer/`,
    ...locales.map((l) => `${base}/${l}/creator-tools/`),
    ...locales.map((l) => `${base}/${l}/`),
    ...locales.map((l) => `${base}/${l}/guide/`),
    ...locales.flatMap((l) => TOOL_PRESETS.map((p) => `${base}/${l}/${p.slug}/`)),
    ...locales.flatMap((l) => GUIDES.map((g) => `${base}/${l}/guide/${g.slug}/`)),
    `${base}/cost/`,
    `${base}/cost/compare/cloudflare-vs-vercel/`,
    `${base}/cost/compare/openai-vs-gemini/`,
    `${base}/cost/compare/openai-vs-claude/`,
    `${base}/cost/compare/netlify-vs-railway/`,
    `${base}/overlay/`,
    `${base}/soundboard/`,
    `${base}/sudoku/`,
    `${base}/coloring/`,
    `${base}/report/`,
    `${base}/bids/`,
    `${base}/grants/`,
    `${base}/slots/`,
    `${base}/ai-models/`,
    `${base}/fx/`,
    `${base}/remote-jobs/`,
    `${base}/cleaning-bid/`,
    `${base}/embroidery-calc/`,
    `${base}/airbnb-guide/`,
    `${base}/n8n-packs/`,
  ];

  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
