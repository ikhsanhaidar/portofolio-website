import { cx } from '../lib/cx';

/** Ikon SVG lokal; label aksesibel disediakan oleh tautan/tombol atau teks di sebelahnya. */
const icons = {
  briefcase: ['M8 6V4h8v2M3 7h18v13H3z', 'M3 11c6 4 12 4 18 0M10 12h4v4h-4z'],
  user: ['M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'M4 21v-2a8 8 0 0 1 16 0v2'],
  route: ['M6 3v14a4 4 0 0 0 8 0V7a4 4 0 0 1 4-4', 'M3 3h6M15 3h6M3 21h6'],
  mail: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
  download: ['M12 3v12m-5-5 5 5 5-5', 'M4 16v5h16v-5'],
  pin: ['M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z', 'M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0'],
  github: [
    'M9 19c-5 1.5-5-2.5-7-3m14 6v-4c0-1-.3-1.8-1-2.3 3.2-.4 6.5-1.6 6.5-7.2a5.5 5.5 0 0 0-1.5-3.8c.2-.8.3-2.2-.2-3.7 0 0-1.3-.4-4.1 1.5a14 14 0 0 0-7.4 0C5.5.6 4.2 1 4.2 1c-.5 1.5-.4 2.9-.2 3.7a5.5 5.5 0 0 0-1.5 3.8c0 5.6 3.3 6.8 6.5 7.2-.7.5-1 1.5-1 2.3v4',
  ],
  linkedin: ['M4 9v12M4 3v1M9 21V9h4v2c1-3 8-3 8 3v7M13 21v-7'],
  book: ['M12 5C9 2 4 3 2 4v16c3-1 7-1 10 1 3-2 7-2 10-1V4c-2-1-7-2-10 1Z', 'M12 5v16M5 8h4M5 12h4M15 8h4M15 12h4'],
  cpu: ['M6 6h12v12H6zM9 9h6v6H9z', 'M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4'],
  network: ['M9 3h6v6H9zM2 16h6v6H2zM16 16h6v6h-6z', 'M12 9v4M5 16v-3h14v3'],
  scan: ['M8 3H3v5M16 3h5v5M3 16v5h5M16 21h5v-5', 'M2 12h20M8 8h8v8H8'],
  code: ['m8 5-7 7 7 7m8-14 7 7-7 7M14 3l-4 18'],
  layers: ['m12 2 10 6-10 6L2 8z', 'm2 12 10 6 10-6M2 16l10 6 10-6'],
  database: ['M21 5c0 4-18 4-18 0s18-4 18 0v14c0 4-18 4-18 0V5', 'M3 12c0 4 18 4 18 0'],
  terminal: ['M3 3h18v18H3z', 'm6 8 4 4-4 4m7 0h5'],
  container: ['M2 13h20c-1 7-5 9-11 8-5-1-7-3-9-8Z', 'M5 9h4v4H5zM9 5h4v4H9zM9 9h4v4h-4zM13 9h4v4h-4z'],
  python: [
    'M12 3H8a3 3 0 0 0-3 3v3h8v3H6a4 4 0 0 0 0 8h3',
    'M12 21h4a3 3 0 0 0 3-3v-3h-8v-3h7a4 4 0 0 0 0-8h-3M9 6h.01M15 18h.01',
  ],
  atom: [
    'M22 12c0 2-4.5 4-10 4S2 14 2 12s4.5-4 10-4 10 2 10 4Z',
    'M17 3.3c1.7 1-0.3 6-3 10.7S7 22 5.3 21s.3-6 3-10.7S15.3 2.3 17 3.3Z',
    'M7 3.3c-1.7 1 .3 6 3 10.7S17 22 18.7 21s-.3-6-3-10.7S8.7 2.3 7 3.3ZM12 12h.01',
  ],
  brain: [
    'M12 4C9 0 4 4 5 7c-5 0-4 7-1 8-1 4 5 8 8 4 3 4 9 0 8-4 3-1 4-8-1-8 1-3-4-7-7-3Z',
    'M12 4v15M5 7l3 2m-4 6 4-2M19 7l-3 2m4 6-4-2',
  ],
  cloud: ['M6 19h12a5 5 0 0 0 1-10 7 7 0 0 0-13-1 5.5 5.5 0 0 0 0 11Z'],
  badge: [
    'M16 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    'M9 2h6l2 2 3 2v6l-3 2-2 2H9l-2-2-3-2V6l3-2z',
    'M7 14 5 22l5-2 2 2 2-2 5 2-2-8',
  ],
  graduation: ['m2 8 10-5 10 5-10 5z', 'M6 10v7c4 3 8 3 12 0v-7M22 8v10'],
  building: ['M4 21V3h16v18M1 21h22M9 21v-5h6v5', 'M8 7h1m6 0h1M8 11h1m6 0h1'],
  users: [
    'M10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    'M1 21v-3a6 6 0 0 1 12 0v3M15 12a6 6 0 0 1 8 6v3',
  ],
  wallet: ['M3 5h17v15H3zM3 5l14-3v3', 'M16 10h6v5h-6zM18 12.5h.01'],
  mic: ['M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z', 'M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8'],
  shield: ['M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6z', 'm8 12 3 3 5-6'],
  leaf: ['M4 20C0 8 9 2 22 2c0 13-6 22-18 18Z', 'M3 21 17 7M7 17v-6m4 2h6'],
  calendar: ['M3 5h18v16H3zM7 2v6M17 2v6M3 11h18M7 15h2m6 0h2M7 18h2'],
  globe: ['M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0', 'M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20'],
  file: ['M5 2h9l5 5v15H5zM14 2v6h5', 'M9 12h6M9 16h6'],
  up: ['M12 21V3m-7 7 7-7 7 7'],
} satisfies Record<string, string[]>;

/** Nama ikon yang tersedia; salah ketik ditolak oleh tsc. */
export type IconName = keyof typeof icons;

export default function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  const paths: string[] = icons[name];
  return (
    <svg
      className={cx('icon', `icon-${name}`, className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map(d => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
