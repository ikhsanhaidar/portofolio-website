'use client';

import { useEffect, useState } from 'react';
import { portfolio as p } from '../data/portfolio';
import { THEME_STORAGE_KEY } from '../lib/theme';
import { safeSet } from '../lib/storage';

/** Tombol tema. Menandai `data-hydrated` agar skrip init tahu bundle berhasil dimuat. */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setDark(root.dataset.theme === 'dark');
    root.dataset.hydrated = '';
  }, []);

  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    safeSet(() => localStorage, THEME_STORAGE_KEY, next);
    setDark(!dark);
  };

  return (
    <button type="button" className="theme-toggle" data-theme-toggle="" aria-pressed={dark} onClick={toggle}>
      {p.labels.darkMode}
    </button>
  );
}
