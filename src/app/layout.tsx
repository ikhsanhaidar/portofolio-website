import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter/wght.css';
import '../styles/global.css';
import '../styles/components.css';
import '../styles/home.css';
import '../styles/about.css';
import '../styles/project.css';
import '../styles/story.css';
import { portfolio as p } from '../data/portfolio';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SmoothScroll from '../components/motion/SmoothScroll';
import Loader from '../components/motion/Loader';
import PageTransition from '../components/motion/PageTransition';
import ViewCursor from '../components/motion/ViewCursor';
import JsonLd from '../components/JsonLd';
import { themeInitScript } from '../lib/theme';
import { buildMetadata } from '../lib/metadata';
import { buildStructuredData } from '../lib/structured-data';
import { siteUrl } from '../lib/site';

export const metadata: Metadata = buildMetadata({ path: '/' });
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light dark' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={p.meta.language} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={buildStructuredData(siteUrl)} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          {p.labels.skip}
        </a>
        <SmoothScroll />
        <Loader />
        <PageTransition />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer year={new Date().getFullYear()} />
        <ViewCursor />
      </body>
    </html>
  );
}
