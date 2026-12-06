'use client';

import { useEffect, useRef, useState } from 'react';
import { portfolio as p } from '../../data/portfolio';
import type { WorkItem } from '../../lib/projects';
import { resolveViewMode, VIEW_STORAGE_KEY, type ViewMode } from '../../lib/view-mode';
import { safeGet, safeSet } from '../../lib/storage';
import { prefersReducedMotion, registerGsap } from '../../lib/motion';
import TransitionLink from '../motion/TransitionLink';
import ParallaxImage from '../motion/ParallaxImage';

const MODES: ViewMode[] = ['grid', 'list'];

function CardBody({ item }: { item: WorkItem }) {
  return (
    <>
      <div className="work-card-meta">
        <span className="work-num">({item.number})</span>
        <span className="work-category">{item.category}</span>
        <h2 className="work-title">{item.title}</h2>
      </div>
      <div className="work-card-media">
        {item.cover ? (
          <ParallaxImage asset={item.cover} />
        ) : (
          // Bingkai tipografis untuk proyek tanpa sampul: nomor + judul di bidang --ink.
          <div className="work-card-type" aria-hidden="true">
            <span>({item.number})</span>
            <span>{item.title}</span>
          </div>
        )}
      </div>
    </>
  );
}

function RowBody({ item }: { item: WorkItem }) {
  return (
    <>
      <span className="work-row-num">({item.number})</span>
      <span className="work-row-main">
        <span className="work-row-title">{item.title}</span>
        <span className="work-row-category">{item.category}</span>
      </span>
    </>
  );
}

// Daftar karya beranda: GRID (baris bergambar) atau LIST (satu baris per proyek). SSR selalu grid.
export default function WorkIndex({ items }: { items: WorkItem[] }) {
  const [mode, setMode] = useState<ViewMode>('grid');
  const changed = useRef(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    setMode(resolveViewMode(safeGet(() => localStorage, VIEW_STORAGE_KEY)));
  }, []);

  // Baris list masuk dengan stagger hanya saat pengunjung mengganti mode, bukan saat dimuat.
  useEffect(() => {
    const el = listRef.current;
    if (!changed.current || mode !== 'list' || !el || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.work-row-inner'),
        { yPercent: 100 },
        { yPercent: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out' },
      );
    }, el);
    return () => ctx.revert();
  }, [mode]);

  const choose = (next: ViewMode) => {
    if (next === mode) return;
    changed.current = true;
    setMode(next);
    safeSet(() => localStorage, VIEW_STORAGE_KEY, next);
  };

  return (
    <>
      <div className="work-toggle" role="group" aria-label={`${p.labels.grid} / ${p.labels.list}`}>
        {MODES.map((m, i) => (
          <span key={m} className="work-toggle-item">
            {i > 0 && (
              <span className="work-toggle-sep" aria-hidden="true">
                /
              </span>
            )}
            <button type="button" data-view-toggle={m} aria-pressed={mode === m} onClick={() => choose(m)}>
              {m === 'grid' ? p.labels.grid : p.labels.list}
            </button>
          </span>
        ))}
      </div>
      <div className="work-view" data-view={mode}>
        {mode === 'grid' ? (
          <div className="work-grid">
            {items.map(item => (
              <article className="work-card" key={item.slug}>
                {item.href ? (
                  <TransitionLink className="work-card-link" href={item.href} data-cursor="view">
                    <CardBody item={item} />
                  </TransitionLink>
                ) : (
                  <div className="work-card-link">
                    <CardBody item={item} />
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <ul className="work-list" ref={listRef}>
            {items.map(item => (
              <li key={item.slug}>
                {item.href ? (
                  <TransitionLink className="work-row" href={item.href}>
                    <span className="work-row-inner">
                      <RowBody item={item} />
                    </span>
                  </TransitionLink>
                ) : (
                  <div className="work-row">
                    <span className="work-row-inner">
                      <RowBody item={item} />
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
