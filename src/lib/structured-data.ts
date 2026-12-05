import { portfolio as p } from '../data/portfolio.ts';
import { publicAsset } from './assets.ts';

type Node = Record<string, unknown>;

/** JSON-LD yang sama dengan Base.astro: Person selalu; url, @id, image, dan WebSite hanya bila origin produksi diketahui. */
export function buildStructuredData(siteOrigin: string | undefined): { '@context': string; '@graph': Node[] } {
  const site = siteOrigin ? new URL(siteOrigin) : undefined;
  const person: Node = {
    '@type': 'Person',
    name: p.profile.name,
    description: p.profile.identity,
    ...(site ? { url: site.href, '@id': new URL('/#person', site).href } : {}),
    sameAs: [p.contact.linkedin, p.contact.github, p.contact.medium],
    knowsAbout: p.profile.disciplines,
    ...(site && publicAsset(p.profile.portrait.src) ? { image: new URL(p.profile.portrait.src, site).href } : {}),
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      ...(site ? [{ '@type': 'WebSite', url: site.href, name: p.meta.title, inLanguage: p.meta.language }] : []),
    ],
  };
}
