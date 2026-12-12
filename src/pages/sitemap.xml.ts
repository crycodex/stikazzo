import type { APIRoute } from 'astro';

const LAST_MOD = '2026-12-12';

const routes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/privacidad', changefreq: 'monthly', priority: '0.7' },
  { path: '/terminos', changefreq: 'monthly', priority: '0.7' },
];

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://stikazo.vercel.app');

  const urls = routes
    .map((r) => {
      const loc = new URL(r.path, origin).href;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
