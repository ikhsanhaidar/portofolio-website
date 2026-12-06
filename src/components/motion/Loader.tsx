'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { INTRO_DONE_EVENT, INTRO_STORAGE_KEY, shouldPlayIntro, splitChars } from '../../lib/intro';
import { prefersReducedMotion, registerGsap } from '../../lib/motion';
import { safeGet, safeSet } from '../../lib/storage';
import { portfolio as p } from '../../data/portfolio';

// Tirai intro: hanya di beranda, sekali per sesi, tidak pernah di reduced motion.
function LoaderView({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const root = document.documentElement;
    const el = document.querySelector<HTMLElement>('[data-loader]');
    let finished = false;

    // Penanda tahan lama diset SEBELUM event agar MaskText tidak pernah menunggu.
    const finish = () => {
      if (finished) return;
      finished = true;
      root.dataset.introDone = '';
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
      safeSet(() => sessionStorage, INTRO_STORAGE_KEY, '1');
      window.__lenis?.start();
      onDone();
    };

    const play = shouldPlayIntro(
      safeGet(() => sessionStorage, INTRO_STORAGE_KEY),
      prefersReducedMotion(),
    );
    if (!el || !play || 'introDone' in root.dataset) {
      finished = true;
      root.dataset.introDone = '';
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
      onDone();
      return;
    }

    const { gsap } = registerGsap();
    window.__lenis?.stop();
    const chars = el.querySelectorAll('.loader-char');
    const ctx = gsap.context(() => {
      // ignore: animasi yang dipicu event intro (MaskText) tidak boleh terekam di context ini,
      // karena context ini di-revert saat loader dilepas.
      const tl = gsap.timeline({ onComplete: () => ctx.ignore(finish) });
      tl.fromTo(chars, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.02, ease: 'power3.out' })
        .to(chars, { opacity: 0, duration: 0.3, stagger: 0.02, ease: 'power3.in' })
        .to('[data-loader-panel="middle"]', { xPercent: 100, duration: 1, ease: 'power3.inOut' })
        .to('[data-loader-panel="top"]', { yPercent: -100, duration: 1, ease: 'power3.inOut' }, '<')
        .to('[data-loader-panel="bottom"]', { yPercent: 100, duration: 1, ease: 'power3.inOut' }, '<');
    }, el);
    return () => {
      ctx.revert();
      if (!finished) window.__lenis?.start();
    };
  }, [onDone]);

  return (
    <div className="loader" data-loader="" aria-hidden="true">
      <div className="loader-panel" data-loader-panel="top" />
      <div className="loader-panel" data-loader-panel="middle" />
      <div className="loader-panel" data-loader-panel="bottom" />
      <p className="loader-text">
        {splitChars(p.intro.loaderText).map((char, i) => (
          <span className="loader-char" key={i}>
            {char}
          </span>
        ))}
      </p>
    </div>
  );
}

export default function Loader() {
  const pathname = usePathname() ?? '/';
  const [active, setActive] = useState(true);
  const isHome = pathname === '/';

  // Di rute lain loader tidak dirender, tetapi MaskText tetap tidak boleh menunggu.
  useEffect(() => {
    if (!isHome) document.documentElement.dataset.introDone = '';
  }, [isHome]);

  if (!isHome || !active) return null;
  return <LoaderView onDone={() => setActive(false)} />;
}
