import { existsSync } from 'node:fs';
import { mkdir, copyFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { portfolio } from '../src/data/portfolio.ts';
import './prepare-certificates.mjs';
import './prepare-project-media.mjs';

await mkdir('inputs', { recursive: true });
await mkdir('public/images', { recursive: true });
await mkdir('public/documents', { recursive: true });
await mkdir('public/licenses', { recursive: true });

const portrait = [
  'inputs/portrait.jpg',
  'inputs/portrait.png',
  'inputs/WhatsApp Image 2025-09-25 at 13.24.04_9772e9ee.jpg',
].find(existsSync);
if (portrait) {
  // Pertahankan keseluruhan potret; crop responsif dilakukan dengan object-fit CSS.
  await sharp(portrait)
    .rotate()
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 85 })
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
<text x="1030" y="300" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="bold" font-size="96" letter-spacing="-4" fill="#fafafa">${escape(p.initials)}.</text>
<text x="70" y="90" font-family="Inter,Arial,sans-serif" font-size="22" fill="#a1a1aa">${escape(p.name)}</text>
<g font-family="Inter,Arial,sans-serif" font-weight="bold" font-size="64" letter-spacing="-2" fill="#fafafa"><text x="70" y="240">${escape(p.headline[0])}</text><text x="70" y="327">${escape(p.headline[1])}</text><text x="70" y="414" fill="#60a5fa">${escape(p.headline[2])}</text></g>
<text x="70" y="587" font-family="Inter,Arial,sans-serif" font-size="18" fill="#a1a1aa">${escape(p.identity)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(`public${portfolio.meta.socialImage}`);
await writeFile('public/images/social-preview.svg', svg);
console.log('Local social preview and font licenses ready.');
