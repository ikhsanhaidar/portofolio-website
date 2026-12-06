'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Kolom menempel hanya bila seluruh tingginya muat di viewport (di bawah header); bila tidak, ikut scroll.
// Atribut data-sticky diukur di klien; tanpa JS atributnya tidak ada dan kolom tetap statis.
export default function StickyColumn({
  as: Tag = 'div',
  className,
  children,
}: {
  as?: 'div' | 'aside';
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const top = parseFloat(getComputedStyle(el).top) || 0;
      el.dataset.sticky = String(el.getBoundingClientRect().height <= window.innerHeight - top);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
