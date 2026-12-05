import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { portfolio, organizationLogos } from '../src/data/portfolio.ts';

await mkdir('public/images/projects', { recursive: true });
await mkdir('public/images/logos', { recursive: true });
for (const project of portfolio.projects) {
  if (!project.cover || !project.coverSource || !existsSync(`project/${project.coverSource}`)) continue;
  await sharp(`project/${project.coverSource}`)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(`public${project.cover.src}`);
}
for (const logo of Object.values(organizationLogos)) {
  if (!existsSync(`logo/${logo.source}`)) continue;
  await sharp(`logo/${logo.source}`)
    .resize({ width: 320, height: 160, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(`public${logo.src}`);
}
console.log('Supplied project screenshots and organization logos prepared.');
