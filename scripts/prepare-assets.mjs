import { existsSync } from 'node:fs';
import { mkdir, copyFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { portfolio } from '../src/data/portfolio.ts';
import { brandMark, brandMarkSvg } from '../src/lib/brand-mark.ts';
import './prepare-certificates.mjs';
import './prepare-project-media.mjs';
import './prepare-story-media.mjs';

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
// Gambar sosial monokrom: latar #ffffff, teks #010101, nama hero dua baris (weight 500, tracking -0.06em, leading 0.85).
const heroSize = 190;
const heroLeading = heroSize * 0.85;
const markWidth = 96;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#ffffff"/>
${brandMarkSvg({ ink: '#010101', accent: '#010101', x: 1200 - 48 - markWidth, y: 44, width: markWidth })}
<g font-family="Inter,Arial,sans-serif" font-weight="500" font-size="${heroSize}" letter-spacing="${(-0.06 * heroSize).toFixed(1)}" fill="#010101"><text x="44" y="${(630 - 120 - heroLeading).toFixed(1)}">${escape(p.heroName[0])}</text><text x="44" y="${630 - 120}">${escape(p.heroName[1])}</text></g>
<text x="48" y="590" font-family="Inter,Arial,sans-serif" font-weight="500" font-size="20" fill="#6b6b6b">${escape(p.identity)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(`public${portfolio.meta.socialImage}`);
await writeFile('public/images/social-preview.svg', svg);
// Favicon dan ikon dari monogram: latar #010101, huruf dan titik #ffffff (accent = ink).
const icon = (size, radius, pad) => {
  const width = size - pad * 2;
  const y = (size - (width * brandMark.height) / brandMark.width) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#010101"/>${brandMarkSvg({ ink: '#ffffff', accent: '#ffffff', x: pad, y, width })}</svg>`;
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
