import type { Metadata } from 'next';
import { portfolio as p } from '../data/portfolio';
import { buildMetadata } from '../lib/metadata';
import TransitionLink from '../components/motion/TransitionLink';
import Arrow from '../components/Arrow';

export const metadata: Metadata = buildMetadata({ title: `404 — ${p.profile.name}`, path: '/404.html', noindex: true });

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="not-found-label">404</p>
      <h1 className="not-found-title">{p.labels.notFound}</h1>
      <p className="not-found-body">{p.labels.notFoundBody}</p>
      <TransitionLink className="not-found-link" href="/">
        {p.labels.notFoundAction}
        <Arrow />
      </TransitionLink>
    </section>
  );
}
