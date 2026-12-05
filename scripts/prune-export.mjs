/** Static export selalu menulis metadata route; tanpa SITE_URL sitemap tidak boleh ada (perilaku sama dengan versi Astro). */
import { rm } from 'node:fs/promises';
import { resolveSiteUrl } from '../src/lib/site-url.mjs';

const site = resolveSiteUrl(process.env.SITE_URL);
if (!site) await rm('out/sitemap.xml', { force: true });
console.log(site ? `Production metadata: ${site}` : 'No SITE_URL: canonical/sitemap omitted; indexing disabled.');
