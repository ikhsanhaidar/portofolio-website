import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '../styles/global.css';
import '../styles/journey.css';
import '../styles/components.css';
import { portfolio as p } from '../data/portfolio';
import Header from '../components/Header';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import { buildMetadata } from '../lib/metadata';
import { buildStructuredData } from '../lib/structured-data';
import { siteUrl } from '../lib/site';

export const metadata: Metadata = buildMetadata({ path: '/' });
export const viewport: Viewport = { themeColor: '#090d0b', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={p.meta.language}>
      <head>
        <JsonLd data={buildStructuredData(siteUrl)} />
      </head>
      <body>
        <a className="skip-link" href="#main">{p.labels.skip}</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
