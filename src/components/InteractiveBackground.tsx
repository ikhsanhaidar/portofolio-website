'use client';

import { useEffect } from 'react';
import { portfolio as p } from '../data/portfolio';
import { initializeBackground } from '../scripts/background';

/** Markup dirender di server (statis bila JS gagal); animasi dipasang setelah hydration dan dilepas saat unmount. */
export default function InteractiveBackground() {
  useEffect(() => initializeBackground(), []);
  return (
    <>
      <div className="ambient-scene" aria-hidden="true" data-background-scene="" data-state="static">
        <canvas data-background-canvas="" data-state="static"></canvas>
      </div>
      <button
        className="ambient-toggle"
        type="button"
        data-background-toggle=""
        hidden
        data-pause-label={p.labels.pauseBackground}
        data-resume-label={p.labels.resumeBackground}
        aria-label={p.labels.pauseBackground}
        title={p.labels.pauseBackground}
        aria-pressed="false"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <g data-pause-icon="">
            <path d="M8 5v14M16 5v14" />
          </g>
          <g data-play-icon="">
            <path d="m8 5 11 7-11 7Z" strokeLinejoin="round" />
          </g>
        </svg>
        <span data-background-label="">{p.labels.pauseBackground}</span>
      </button>
    </>
  );
}
