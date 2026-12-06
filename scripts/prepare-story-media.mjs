import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { portfolio } from '../src/data/portfolio.ts';

// Foto Playground: sumber asli di story/ (di-ignore git). Hitam-putih dan digelapkan
// (piksel paling terang ≈ #6c–#78 setelah kompresi). Bersama lapisan .story-scrim (12% hitam)
// teks putih di atasnya tetap ≥ 4.5:1 di titik mana pun.
await mkdir('public/images/story', { recursive: true });
let prepared = 0;
for (const chapter of portfolio.story.chapters) {
  const source = `story/${chapter.image.source}`;
  if (!existsSync(source)) continue;
  await sharp(source)
    .rotate()
    .resize({ width: chapter.image.width, withoutEnlargement: true })
    .grayscale()
    .linear(0.4, 4)
    .webp({ quality: 78, effort: 6 })
    .toFile(`public${chapter.image.src}`);
  prepared++;
}
console.log(`Story photos prepared: ${prepared}/${portfolio.story.chapters.length}.`);
