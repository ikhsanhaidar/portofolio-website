'use client';

import { usePathname } from 'next/navigation';
import { portfolio as p } from '../data/portfolio';
import TransitionLink from './motion/TransitionLink';
import ThemeToggle from './ThemeToggle';
import Arrow from './Arrow';

export default function Footer({ year }: { year: number }) {
  const pathname = usePathname() ?? '/';
  // Playground satu layar penuh, tanpa footer.
  if (pathname.startsWith('/story')) return null;
  const onAbout = pathname.startsWith('/about');
  const links = [
    { label: p.labels.linkedin, href: p.contact.linkedin },
    { label: p.labels.github, href: p.contact.github },
    { label: p.labels.emailShort, href: `mailto:${p.contact.email}` },
    { label: p.labels.medium, href: p.contact.medium },
    { label: p.labels.cvShort, href: p.profile.cv, download: true },
  ];
  return (
    <footer className="site-footer">
      {!onAbout && (
        <TransitionLink className="footer-big" href="/about/">
          {p.labels.aboutLink}
          <Arrow diagonal />
        </TransitionLink>
      )}
      <div className="footer-row">
        <div className="footer-connect">
          <span className="footer-label">{p.labels.connect}</span>
          <ul>
            {links.map(link => (
              <li key={link.label}>
                <a href={link.href} download={link.download ? '' : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-end">
          <span className="footer-label">© {year}</span>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
