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
for (const font of ['dm-sans', 'instrument-serif']) {
  await copyFile(`node_modules/@fontsource/${font}/LICENSE`, `public/licenses/${font}.txt`);
}

const escape = s =>
  s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const p = portfolio.profile;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#090d0b"/>
<path d="M870 0v630M0 535h1200" stroke="#253a2d"/>
<path d="m850 100 160 80 100-140M1010 180l-80 160 190 90m-190-90-80 160M1010 180l110 250" fill="none" stroke="#345c46"/>
<g fill="#68e8ad"><circle cx="850" cy="100" r="4"/><circle cx="1010" cy="180" r="5"/><circle cx="930" cy="340" r="4"/><circle cx="1120" cy="430" r="4"/></g>
<text x="70" y="90" font-family="sans-serif" font-size="22" fill="#68e8ad">${escape(p.name)}</text>
<g font-family="sans-serif" font-weight="bold" font-size="64" fill="#edf6ef"><text x="70" y="240">${escape(p.headline[0])}</text><text x="70" y="327">${escape(p.headline[1])}</text><text x="70" y="414" fill="#68e8ad">${escape(p.headline[2])}</text></g>
<text x="70" y="587" font-family="sans-serif" font-size="18" fill="#a4b5aa">${escape(p.identity)}</text>
<text x="938" y="300" font-family="Georgia,serif" font-style="italic" font-size="160" fill="#68e8ad">${escape(p.initials)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(`public${portfolio.meta.socialImage}`);
await writeFile('public/images/social-preview.svg', svg);
console.log('Local social preview and font licenses ready.');
