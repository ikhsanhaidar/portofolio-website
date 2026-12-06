'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { gsap } from 'gsap';
import { portfolio as p } from '../../data/portfolio';
import { prefersReducedMotion, registerGsap } from '../../lib/motion';
import { createStoryGL, type StoryGL } from '../../lib/story-gl';

const chapters = p.story.chapters;
const pad = (n: number) => String(n).padStart(2, '0');

function Lines({ text, className }: { text: string; className: string }) {
  return (
    <span className={`${className} story-line`}>
      <span className="story-line-inner">{text}</span>
    </span>
  );
}

/**
 * Cerita foto satu layar. Tanpa JS semua bab tampil berurutan (CSS di story.css).
 * Dengan JS: satu bab aktif, NEXT / panah kanan maju dan kembali ke bab 01 setelah bab terakhir.
 * Motion: foto berganti lewat shader (story-gl), teks keluar ke atas lalu bab baru naik dari bawah.
 * Reduced motion: langsung berganti. WebGL tidak ada: foto <img> crossfade lewat CSS.
 */
export default function StoryPlayer() {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const indexRef = useRef(0);
  const busy = useRef(false);
  const glRef = useRef<StoryGL | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);

  const linesOf = (i: number) =>
    root.current?.querySelectorAll<HTMLElement>(`[data-chapter="${i}"] .story-line-inner`) ?? [];

  useEffect(() => {
    const el = root.current;
    const canvas = canvasRef.current;
    if (!el || !canvas || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      // Bab pertama naik dari balik topeng. y: 0 agar translateY(100%) dari CSS tidak terbaca sebagai piksel.
      gsap.fromTo(linesOf(0), { y: 0, yPercent: 100 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: 'power3.out' });
    }, el);
    ctxRef.current = ctx;

    const gl = createStoryGL(
      canvas,
      chapters.map(c => c.image.src),
    );
    glRef.current = gl;
    if (gl) {
      gl.ready(0).then(() => {
        gl.draw(0, 0, 0);
        el.dataset.gl = '';
        gl.ready(1);
      });
    }
    return () => {
      ctx.revert();
      ctxRef.current = null;
      gl?.destroy();
      glRef.current = null;
      delete el.dataset.gl;
    };
  }, []);

  const next = useCallback(() => {
    if (busy.current) return;
    const from = indexRef.current;
    const to = (from + 1) % chapters.length;
    const done = () => {
      indexRef.current = to;
      setAnnouncement(`(${pad(to + 1)}) ${chapters[to].title}`);
    };
    const ctx = ctxRef.current;
    if (!ctx || prefersReducedMotion()) {
      setIndex(to);
      done();
      return;
    }
    busy.current = true;
    const { gsap } = registerGsap();
    const gl = glRef.current;
    // Tekstur bab tujuan biasanya sudah dimuat lebih dulu (preload satu bab ke depan).
    const start = () =>
      ctx.add(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            busy.current = false;
            gl?.ready((to + 1) % chapters.length);
          },
        });
        tl.to(linesOf(from), { yPercent: -100, duration: 0.5, stagger: 0.03, ease: 'power3.in' });
        tl.add(() => {
          gsap.set(linesOf(to), { y: 0, yPercent: 100 });
          flushSync(() => setIndex(to));
          done();
        });
        tl.to(linesOf(to), { yPercent: 0, duration: 0.9, stagger: 0.06, ease: 'power3.out' });
        if (gl) {
          const state = { progress: 0 };
          tl.to(
            state,
            {
              progress: 1,
              duration: 1.3,
              ease: 'power2.inOut',
              onUpdate: () => gl.draw(from, to, state.progress),
            },
            0.1,
          );
        }
      });
    if (gl) gl.ready(to).then(() => ctxRef.current && start());
    else start();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' || e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      e.preventDefault();
      next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next]);

  return (
    <div className="story" ref={root} data-story="">
      <canvas className="story-canvas" ref={canvasRef} aria-hidden="true" />
      <ol className="story-chapters">
        {chapters.map((chapter, i) => (
          <li
            key={chapter.image.src}
            className="story-chapter"
            data-chapter={i}
            data-active={i === index ? '' : undefined}
            aria-hidden={i === index ? undefined : true}
          >
            <img
              className="story-img"
              src={chapter.image.src}
              alt={chapter.image.alt}
              width={chapter.image.width}
              height={chapter.image.height}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : undefined}
            />
            <div className="story-scrim" aria-hidden="true" />
            <Lines className="story-number" text={`(${pad(i + 1)})`} />
            <h2 className="story-title">
              <Lines className="story-title-line" text={chapter.title} />
            </h2>
            {chapter.body && (
              <p className="story-body">
                <Lines className="story-body-line" text={chapter.body} />
              </p>
            )}
            <p className="story-credit">
              {p.labels.photo}:{' '}
              <a href={chapter.image.credit.url} rel="noopener noreferrer" target="_blank">
                {chapter.image.credit.name}
              </a>{' '}
              / Unsplash
            </p>
          </li>
        ))}
      </ol>
      <button type="button" className="story-next" onClick={next} aria-label={p.labels.nextChapter}>
        <span className="story-line">
          <span className="story-next-inner">{p.labels.next}</span>
        </span>
      </button>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
