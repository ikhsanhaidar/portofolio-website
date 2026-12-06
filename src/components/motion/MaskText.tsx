'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { INTRO_DONE_EVENT, INTRO_STORAGE_KEY, shouldPlayIntro } from '../../lib/intro';
import { safeGet } from '../../lib/storage';
import { prefersReducedMotion, registerGsap } from '../../lib/motion';

type Props = {
  lines: string[];
  as?: 'h1' | 'h2' | 'p';
  className?: string;
  id?: string;
  waitForIntro?: boolean;
  /** Elemen tambahan di ujung baris terakhir (mis. tanda ©26 di hero), ikut naik bersama baris itu. */
  suffix?: ReactNode;
  /** Teks untuk pembaca layar bila berbeda dari baris yang terlihat (mis. nama lengkap di hero). */
  label?: string;
};

// Teks per baris yang naik dari balik topeng. Keadaan awal tersembunyi hanya di html[data-motion].
export default function MaskText({ lines, as: Tag = 'h1', className, id, waitForIntro = false, suffix, label }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    let cleanup: (() => void) | undefined;
    const ctx = gsap.context(self => {
      const inner = el.querySelectorAll('.mask-inner');
      // self.add: tween milik context ini. Tanpanya, tween yang dibuat di dalam onComplete
      // timeline Loader terekam di context Loader dan ikut di-revert saat Loader dilepas.
      const play = () =>
        self.add(() => gsap.to(inner, { yPercent: 0, stagger: 0.08, duration: 1, ease: 'power3.out' }));
      // GSAP membaca translateY(100%) dari CSS sebagai `y` piksel; nolkan agar hanya yPercent yang menggeser.
      gsap.set(inner, { y: 0, yPercent: 100 });

      // Penanda tahan lama dari Loader: bila sudah ada, event mungkin terlanjur lewat.
      // Tanpa loader (atau intro tak diputar) animasi langsung jalan agar tidak menggantung.
      const done = 'introDone' in document.documentElement.dataset;
      const waits =
        waitForIntro &&
        !done &&
        document.querySelector('[data-loader]') !== null &&
        shouldPlayIntro(
          safeGet(() => sessionStorage, INTRO_STORAGE_KEY),
          false,
        );
      if (!waits) {
        play();
        return;
      }
      window.addEventListener(INTRO_DONE_EVENT, play, { once: true });
      cleanup = () => window.removeEventListener(INTRO_DONE_EVENT, play);
    }, el);
    return () => {
      cleanup?.();
      ctx.revert();
    };
  }, [waitForIntro]);

  return (
    <Tag ref={ref as never} id={id} className={['mask-text', className].filter(Boolean).join(' ')}>
      {label && <span className="sr-only">{label}</span>}
      {lines.map((line, i) => (
        <span className="mask-line" key={i} aria-hidden={label ? true : undefined}>
          <span className="mask-inner">
            {line}
            {i === lines.length - 1 && suffix}
          </span>
        </span>
      ))}
    </Tag>
  );
}
