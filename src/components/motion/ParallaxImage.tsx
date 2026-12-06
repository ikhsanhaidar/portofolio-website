'use client';

import { useEffect, useRef } from 'react';
import type { Asset } from '../../data/portfolio';
import { prefersReducedMotion, registerGsap } from '../../lib/motion';

// Bingkai overflow hidden; gambar 115% (top -7.5%) digeser yPercent -6.5 -> 6.5 mengikuti scroll.
// yPercent relatif ke tinggi gambar: 6.5% x 1.15 = 7.5% bingkai, tepat sebesar kelonggarannya (tanpa celah).
// Di reduced motion tidak ada ScrollTrigger dan CSS membuat gambar setinggi bingkai.
export default function ParallaxImage({ asset }: { asset: Asset }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector('img'),
        { yPercent: -6.5 },
        {
          yPercent: 6.5,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="parallax-frame" ref={frame}>
      <img src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} loading="lazy" decoding="async" />
    </div>
  );
}
