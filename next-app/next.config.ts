import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  // Selama hidup berdampingan dengan Astro, ada dua lockfile; tetapkan root ke folder ini.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
