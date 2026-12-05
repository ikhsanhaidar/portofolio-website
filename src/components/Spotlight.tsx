'use client';

import { useEffect, useRef } from 'react';

/** Cahaya radial halus yang mengikuti mouse. CSS menyembunyikannya di layar sentuh dan saat reduced motion. */
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const spotlight = ref.current!;
    let frame = 0,
      x = 0,
      y = 0;
    const paint = () => {
      frame = 0;
      spotlight.style.setProperty('--spot-x', `${x}px`);
      spotlight.style.setProperty('--spot-y', `${y}px`);
      spotlight.dataset.active = 'true';
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      spotlight.dataset.active = 'false';
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return <div ref={ref} className="spotlight" aria-hidden="true" data-spotlight="" data-active="false"></div>;
}
