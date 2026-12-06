'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import TransitionLink from './motion/TransitionLink';
import BrandMark from './BrandMark';
import { portfolio as p } from '../data/portfolio';

/**
 * Header tetap, teks putih dengan mix-blend-mode: difference sehingga selalu berlawanan dengan latar.
 * Penanda `data-hydrated` diset di sini juga, karena header ada di setiap halaman.
 */
export default function Header() {
  const pathname = usePathname() ?? '/';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.hydrated = '';
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="site-header" data-header="" data-scrolled={scrolled ? 'true' : 'false'}>
      <TransitionLink className="brand" href="/" aria-label={`${p.labels.portfolio} — ${p.profile.name}`}>
        <BrandMark className="brand-mark" />
        <span className="brand-swap">
          <span data-swap="portfolio">{p.labels.portfolio}</span>
          <span data-swap="name" aria-hidden="true">
            {p.profile.brand}
          </span>
        </span>
      </TransitionLink>
      <nav aria-label={p.labels.navigation}>
        {p.nav.map(item => (
          <TransitionLink key={item.href} href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
            {item.label}
          </TransitionLink>
        ))}
      </nav>
    </header>
  );
}
