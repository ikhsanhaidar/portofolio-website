import type { ReactNode } from 'react';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '../styles/global.css';
import '../styles/journey.css';
import { portfolio as p } from '../data/portfolio';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={p.meta.language}>
      <body>{children}</body>
    </html>
  );
}
