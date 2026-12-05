import type { Metadata } from 'next';
import { portfolio as p } from '../data/portfolio.ts';
import { publicAsset } from './assets.ts';
import { siteUrl } from './site.ts';

type PageMeta = { title?: string; description?: string; path: string; noindex?: boolean };

/**
 * Padanan <head> Base.astro. Tanpa SITE_URL: noindex, tanpa canonical/og:url/og:image.
 * Dengan SITE_URL: index, canonical, og:url, og:image, dan kartu Twitter.
 */
export function buildMetadata({
  title = p.meta.title,
  description = p.meta.description,
  path,
  noindex = false,
}: PageMeta): Metadata {
  const indexable = Boolean(siteUrl) && !noindex;
  const canonical = siteUrl && indexable ? new URL(path, siteUrl).href : undefined;
  const socialImage = publicAsset(p.meta.socialImage);
  const image = siteUrl && socialImage ? new URL(socialImage, siteUrl).href : undefined;
  return {
    title,
    description,
    robots: { index: indexable, follow: indexable },
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      ],
      apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
    },
    // Selalu set alternates: metadata anak menimpa milik layout per kunci, jadi null menghapus canonical warisan.
    alternates: { canonical: canonical ?? null },
    openGraph: {
      type: 'website',
      siteName: p.profile.name,
      title,
      description,
      ...(canonical ? { url: canonical } : {}),
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: p.meta.socialAlt }] } : {}),
    },
    ...(image ? { twitter: { card: 'summary_large_image', images: [image] } } : {}),
  };
}
