'use client';

import type { ComponentProps } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { prefersReducedMotion } from '../../lib/motion';
import { coverPanel, getPanel, resetPanel } from './PageTransition';

// Pembungkus next/link: panel menutup layar dulu, lalu router.push. Klik modifier dan tautan luar tidak memicu onNavigate.
export default function TransitionLink({ onNavigate, ...props }: ComponentProps<typeof Link>) {
  const router = useRouter();
  const { href } = props;

  return (
    <Link
      {...props}
      onNavigate={e => {
        onNavigate?.(e);
        if (typeof href !== 'string' || prefersReducedMotion()) return;
        const target = new URL(href, window.location.href);
        if (target.pathname === window.location.pathname) return;
        if (getPanel()?.dataset.busy !== undefined) return;
        e.preventDefault();
        coverPanel().then(done => {
          if (!done) return;
          router.push(href);
          // Jaring pengaman: bila rute tidak pernah berganti, panel tidak boleh menetap.
          window.setTimeout(() => {
            if (window.location.pathname !== target.pathname) resetPanel();
          }, 4000);
        });
      }}
    />
  );
}
