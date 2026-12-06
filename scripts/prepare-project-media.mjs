import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { portfolio, organizationLogos } from '../src/data/portfolio.ts';

// Sumber asli di project/ dan logo/ (di-ignore git). Bila sumber tidak ada, salinan publik yang
// sudah dibuat dipertahankan sehingga build hosting tetap jalan tanpa folder sumber.

// Mockup laptop: foto Devin Pickell (Unsplash License) di project/mockup-laptop.jpg, 2400 × 1398.
// Layar foto menghadap kamera (16:10), jadi screenshot cukup ditempel tanpa koreksi perspektif.
const LAPTOP = 'project/mockup-laptop.jpg';
const SCREEN = { left: 691, top: 490, width: 1020, height: 636 };
// Potongan 4:3 di sekitar laptop; tinggi foto kurang, sisanya diisi pantulan tepi atas/bawah.
// Lebar laptop ≈ 61% gambar sehingga tetap utuh di bingkai persegi (mobile) beranda.
const CROP = { left: 132, width: 2160, height: 1398 };
const OUTPUT = { width: 1600, height: 1200 };

async function mockup(screenPath, out) {
  const screen = await sharp(screenPath)
    .resize(SCREEN.width, SCREEN.height, { fit: 'cover', position: 'northwest' })
    .toBuffer();
  // Tiap langkah dipisah: sharp menjalankan resize/extract/extend dalam urutan tetapnya sendiri.
  const composed = await sharp(LAPTOP)
    .composite([{ input: screen, left: SCREEN.left, top: SCREEN.top }])
    .toBuffer();
  const cropped = await sharp(composed)
    .extract({ left: CROP.left, top: 0, width: CROP.width, height: CROP.height })
    .toBuffer();
  const extra = (CROP.width * 3) / 4 - CROP.height;
  const extended = await sharp(cropped)
    .extend({ top: Math.floor(extra / 2), bottom: Math.ceil(extra / 2), extendWith: 'mirror' })
    .toBuffer();
  await sharp(extended).resize(OUTPUT.width, OUTPUT.height).webp({ quality: 86, effort: 6 }).toFile(out);
}

await mkdir('public/images/projects', { recursive: true });
await mkdir('public/images/logos', { recursive: true });
for (const project of portfolio.projects) {
  const screen = project.screenSource && `project/${project.screenSource}`;
  if (project.cover && screen && existsSync(screen) && existsSync(LAPTOP)) {
    await mockup(screen, `public${project.cover.src}`);
  }
  for (const image of project.gallery) {
    if (!existsSync(`project/${image.source}`)) continue;
    await mkdir(`public${image.src.slice(0, image.src.lastIndexOf('/'))}`, { recursive: true });
    await sharp(`project/${image.source}`)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 86, effort: 6 })
      .toFile(`public${image.src}`);
  }
}
for (const logo of Object.values(organizationLogos)) {
  if (!existsSync(`logo/${logo.source}`)) continue;
  await sharp(`logo/${logo.source}`)
    .resize({ width: 320, height: 160, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(`public${logo.src}`);
}
console.log('Project mockups, gallery screenshots, and organization logos prepared.');
