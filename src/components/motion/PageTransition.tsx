'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { EASE_EXPO } from '../../lib/motion';

export function getPanel(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-page-transition]');
}

// Reset keras: batalkan animasi dan sembunyikan panel agar tidak pernah menutupi halaman.
export function resetPanel(): void {
  const panel = getPanel();
  if (!panel) return;
  panel.getAnimations().forEach(a => a.cancel());
  panel.style.visibility = 'hidden';
  delete panel.dataset.busy;
}

// Panel menutup layar dari bawah ke atas.
// Resolve true bila selesai, false bila dibatalkan (mis. Back di tengah transisi).
export function coverPanel(): Promise<boolean> {
  const panel = getPanel();
  if (!panel) return Promise.resolve(true);
  panel.dataset.busy = '';
  panel.style.visibility = 'visible';
  const anim = panel.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], {
    duration: 600,
    easing: EASE_EXPO,
    fill: 'forwards',
  });
  return anim.finished.then(
    () => true,
    () => false,
  );
}

export default function PageTransition() {
  const pathname = usePathname();
  const first = useRef(true);

  // Halaman baru siap: buka panel ke atas lalu sembunyikan.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const panel = getPanel();
    if (!panel || panel.style.visibility !== 'visible') return;
    panel.getAnimations().forEach(a => a.cancel());
    const anim = panel.animate([{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 0 100% 0)' }], {
      duration: 600,
      easing: EASE_EXPO,
      fill: 'forwards',
    });
    anim.finished.then(resetPanel, () => undefined);
  }, [pathname]);

  // Back/forward dan bfcache selalu mengembalikan panel ke tersembunyi.
  useEffect(() => {
    window.addEventListener('pageshow', resetPanel);
    window.addEventListener('popstate', resetPanel);
    return () => {
      window.removeEventListener('pageshow', resetPanel);
      window.removeEventListener('popstate', resetPanel);
    };
  }, []);

  return <div className="page-transition" data-page-transition="" aria-hidden="true" />;
}
