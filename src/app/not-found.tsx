import type { Metadata } from 'next';
import { portfolio as p } from '../data/portfolio';
import { buildMetadata } from '../lib/metadata';
import Arrow from '../components/Arrow';

export const metadata: Metadata = buildMetadata({ title: `404 — ${p.profile.name}`, path: '/404.html', noindex: true });

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="eyebrow">404</p>
      <h1>{p.labels.notFound}</h1>
      <p>{p.labels.notFoundBody}</p>
      <a className="button button-dark" href="/">
        {p.labels.notFoundAction}
        <Arrow />
      </a>
    </section>
  );
}
