import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import { resolveSiteUrl } from './src/lib/site-url.mjs';

const env = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '');
const site = resolveSiteUrl(process.env.SITE_URL || env.SITE_URL);
export default defineConfig({
  ...(site ? { site } : {}),
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
