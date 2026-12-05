import { existsSync } from 'node:fs';
import { mkdir, copyFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { portfolio } from '../src/data/portfolio.ts';
import { brandMark, brandMarkSvg } from '../src/lib/brand-mark.ts';
import './prepare-certificates.mjs';
import './prepare-project-media.mjs';

await mkdir('inputs', { recursive: true });
await mkdir('public/images', { recursive: true });
await mkdir('public/documents', { recursive: true });
await mkdir('public/licenses', { recursive: true });

const portrait = [
  'inputs/portrait.webp',
  'inputs/portrait.jpg',
  'inputs/portrait.png',
  'inputs/WhatsApp Image 2025-09-25 at 13.24.04_9772e9ee.jpg',
].find(existsSync);
if (portrait) {
  // Pertahankan keseluruhan potret; crop responsif dilakukan dengan object-fit CSS.
  await sharp(portrait)
    .rotate()
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 75, effort: 6 })
    .toFile(`public${portfolio.profile.portrait.src}`);
  console.log('Portrait optimized; original preserved in inputs/.');
}
const cv = ['inputs/cv.pdf', 'inputs/CV - Mohamad Ikhsan Haidar.pdf'].find(existsSync);
if (cv) {
  await copyFile(cv, `public${portfolio.profile.cv}`);
  console.log('CV copied without modification.');
}
await copyFile('node_modules/@fontsource-variable/inter/LICENSE', 'public/licenses/inter.txt');

const escape = s =>
  s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const p = portfolio.profile;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#09090b"/>
<path d="M870 0v630M0 535h1200" stroke="#27272a"/>
<rect x="938" y="170" width="184" height="184" fill="none" stroke="#3f3f46"/>
<rect x="938" y="170" width="24" height="4" fill="#2563eb"/>
${brandMarkSvg({ ink: '#fafafa', accent: '#60a5fa', x: 960, y: 262 - (140 * brandMark.height) / brandMark.width / 2, width: 140 })}
<text x="70" y="90" font-family="Inter,Arial,sans-serif" font-size="22" fill="#a1a1aa">${escape(p.name)}</text>
<g font-family="Inter,Arial,sans-serif" font-weight="bold" font-size="64" letter-spacing="-2" fill="#fafafa"><text x="70" y="240">${escape(p.headline[0])}</text><text x="70" y="327">${escape(p.headline[1])}</text><text x="70" y="414" fill="#60a5fa">${escape(p.headline[2])}</text></g>
<text x="70" y="587" font-family="Inter,Arial,sans-serif" font-size="18" fill="#a1a1aa">${escape(p.identity)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(`public${portfolio.meta.socialImage}`);
await writeFile('public/images/social-preview.svg', svg);
// Favicon dan ikon dari monogram: latar --paper, huruf putih, titik --accent-text.
const icon = (size, radius, pad) => {
  const width = size - pad * 2;
  const y = (size - (width * brandMark.height) / brandMark.width) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#09090b"/>${brandMarkSvg({ ink: '#fafafa', accent: '#60a5fa', x: pad, y, width })}</svg>`;
};
await writeFile('public/favicon.svg', icon(64, 14, 10));
await sharp(Buffer.from(icon(64, 14, 10)))
  .resize(32, 32)
  .png()
  .toFile('public/favicon-32.png');
await sharp(Buffer.from(icon(180, 0, 32)))
  .png()
  .toFile('public/apple-touch-icon.png');
console.log('Local social preview, icons and font licenses ready.');
