import { existsSync } from 'node:fs';
import { copyFile, mkdir } from 'node:fs/promises';
import { extname, basename, resolve, sep } from 'node:path';
import sharp from 'sharp';
import { certificateFiles } from '../src/data/portfolio.ts';

await mkdir('public/documents/certificates', { recursive: true });
await mkdir('public/images/certificates', { recursive: true });
let copied = 0;
for (const certificate of Object.values(certificateFiles)) {
  const root = resolve('certificate');
  const source = resolve(root, certificate.sourceFile);
  if (!source.startsWith(root + sep)) throw new Error('Certificate source must remain in certificate/.');
  if (!existsSync(source)) continue; // Salinan publik yang di-commit tetap dipakai pada hosting.
  await copyFile(source, `public${certificate.src}`);
  const preview =
    certificate.format === 'PDF'
      ? `artifacts/certificate-previews/${basename(certificate.sourceFile, extname(certificate.sourceFile))}.png`
      : source;
  if (existsSync(preview)) {
    await sharp(preview)
      .rotate(certificate.previewRotation || 0)
      .resize({ width: 960, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(`public${certificate.image.src}`);
  }
  copied++;
}
console.log(`Certificate evidence: ${copied} original files copied; existing public previews preserved.`);
