'use client';

import { useEffect, useRef } from 'react';
import PixelCharacter from './journey/PixelCharacter';

/**
 * Garis timeline dengan karakter piksel yang menempel di tengah layar (CSS sticky).
 * JavaScript hanya menambah dua hal: kaki berjalan saat halaman di-scroll, dan menandai entri yang sedang dilewati.
 */
export default function TimelineWalker() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const walker = ref.current!;
    const entries = walker.closest('.timeline')?.querySelectorAll<HTMLElement>('.timeline-entry') ?? [];
    let idle = 0;
    const onScroll = () => {
      walker.dataset.walking = 'true';
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        walker.dataset.walking = 'false';
      }, 160);
    };
    const observer = new IntersectionObserver(
      changes => {
        for (const change of changes) (change.target as HTMLElement).dataset.active = String(change.isIntersecting);
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    entries.forEach(entry => observer.observe(entry));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(idle);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
  return (
    <div className="timeline-rail" aria-hidden="true">
      <span ref={ref} className="timeline-walker" data-timeline-walker="" data-walking="false">
        <PixelCharacter />
      </span>
    </div>
  );
}
