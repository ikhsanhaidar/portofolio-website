'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { prefersReducedMotion, registerGsap } from '../../lib/motion';

declare global {
  interface Window {
    __lenis?: { stop(): void; start(): void };
    ScrollTrigger?: unknown;
  }
}

// Scroll halus global. Mati di reduced motion; dibuat ulang tiap ganti rute.
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    window.ScrollTrigger = ScrollTrigger;
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.1 });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.__lenis = { stop: () => lenis.stop(), start: () => lenis.start() };

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [pathname]);

  return null;
}
