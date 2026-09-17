import { writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';
import { portfolio } from '../src/data/portfolio.ts';
import { resolveSiteUrl } from '../src/lib/site-url.mjs';

const env = loadEnv('production', process.cwd(), '');
const site = resolveSiteUrl(process.env.SITE_URL || env.SITE_URL);
if (site) {
  const routes = ['/', ...portfolio.projects.filter(p => p.visible && p.detailPage).map(p => `/projects/${p.slug}/`)];
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(path => `<url><loc>${site}${path}</loc></url>`).join('')}</urlset>\n`);
}
await writeFile('dist/robots.txt', site ? `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
console.log(site ? `Production metadata: ${site}` : 'No SITE_URL: canonical/sitemap omitted; indexing disabled.');
