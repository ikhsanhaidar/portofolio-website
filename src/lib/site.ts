import { resolveSiteUrl } from './site-url.mjs';

/** Origin produksi yang sudah divalidasi, atau undefined bila SITE_URL kosong. Dibaca saat build. */
export const siteUrl: string | undefined = resolveSiteUrl(process.env.SITE_URL);
