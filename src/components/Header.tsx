'use client';

import { useEffect, useRef, useState } from 'react';
import { portfolio as p } from '../data/portfolio';

/**
 * Tanpa JavaScript, HTML server membiarkan navigasi terbuka (aria-expanded="true").
 * Setelah hydration, `enhanced` aktif dan menu menjadi toggle tertutup.
 */
export default function Header() {
  const [enhanced, setEnhanced] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setEnhanced(true);
    const header = headerRef.current!;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && toggleRef.current?.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggleRef.current.focus();
      }
    };
    const onDocumentClick = (event: MouseEvent) => {
      if (!header.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 769px)');
    const onBreakpoint = () => setOpen(false);
    // Tandai seksi yang sedang dibaca: seksi yang melewati pita tengah layar menjadi aktif.
    const sections = p.nav
      .map(item => document.getElementById(item.href.split('#')[1]))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
          else setCurrent(previous => (previous === entry.target.id ? null : previous));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach(section => observer.observe(section));
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onDocumentClick);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onDocumentClick);
      desktop.removeEventListener('change', onBreakpoint);
      observer.disconnect();
    };
  }, []);

  const expanded = enhanced ? open : true;
  return (
    <header
      ref={headerRef}
      className={enhanced ? 'site-header enhanced' : 'site-header'}
      id="top"
      data-open={enhanced ? String(open) : undefined}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="container header-inner">
        <a className="brand" href="/" aria-label={`${p.profile.name} — ${p.labels.home}`}>
          <span className="brand-mark" aria-hidden="true">
            {p.profile.initials}
            <span>.</span>
          </span>
          <span className="brand-name">{p.profile.brand}</span>
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          aria-controls="main-nav"
          aria-expanded={expanded}
          data-menu-toggle=""
          data-open-label={p.labels.menu}
          data-close-label={p.labels.closeMenu}
          onClick={() => setOpen(value => !value)}
        >
          <span data-menu-label="">{enhanced && open ? p.labels.closeMenu : p.labels.menu}</span>
          <span className="menu-lines" aria-hidden="true"></span>
        </button>
        <nav
          id="main-nav"
          aria-label={p.labels.navigation}
          onClick={event => {
            if ((event.target as Element).closest('a')) setOpen(false);
          }}
        >
          {p.nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className={i === p.nav.length - 1 ? 'nav-contact' : undefined}
              aria-current={current && item.href.endsWith(`#${current}`) ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
