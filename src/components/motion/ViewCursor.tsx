'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { portfolio as p } from '../../data/portfolio';
import { prefersReducedMotion, registerGsap } from '../../lib/motion';

// Label "(view)" yang mengikuti pointer di atas [data-cursor="view"].
// Tidak dipasang pada pointer kasar (sentuh) atau reduced motion; CSS mematikannya di <= 640px.
export default function ViewCursor() {
  const [enabled, setEnabled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // Dipasang ulang tiap ganti rute agar label tidak tertinggal tampil setelah klik card.
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || prefersReducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const { gsap } = registerGsap();
    const root = document.documentElement;
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 });
    const toX = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const toY = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
    let shown = false;
    let placed = false;

    const show = (on: boolean) => {
      if (on === shown) return;
      shown = on;
      // Penanda di html: cursor bawaan hanya disembunyikan saat label benar-benar tampil.
      if (on) root.dataset.cursorOn = '';
      else delete root.dataset.cursorOn;
      gsap.to(el, { scale: on ? 1 : 0.6, opacity: on ? 1 : 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      // Posisi pertama langsung, tanpa meluncur dari pojok layar.
      if (!placed) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        placed = true;
      }
      toX(e.clientX);
      toY(e.clientY);
      const target = e.target instanceof Element ? e.target.closest('[data-cursor="view"]') : null;
      show(target !== null);
    };
    const hide = () => show(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      gsap.killTweensOf(el);
      delete root.dataset.cursorOn;
    };
  }, [enabled, pathname]);

  if (!enabled) return null;
  return (
    <div className="view-cursor" data-view-cursor="" aria-hidden="true" ref={ref}>
      {p.labels.view}
    </div>
  );
}
