import type { MetadataRoute } from 'next';
import { portfolio as p } from '../data/portfolio';
import { getDetailProjects } from '../lib/projects';
import { siteUrl } from '../lib/site';

export const dynamic = 'force-static';

/** Tanpa SITE_URL file ini dihapus dari out/ oleh scripts/prune-export.mjs. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return ['/', '/about/', '/story/', ...getDetailProjects(p.projects).map(project => `/projects/${project.slug}/`)].map(
    path => ({
      url: `${siteUrl}${path}`,
    }),
  );
}
