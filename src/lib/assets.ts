import { existsSync, statSync } from 'node:fs';
import { resolve, sep } from 'node:path';

/** File lokal yang hilang tidak pernah menghasilkan kontrol atau gambar rusak. */
export function publicAsset(path: string | null | undefined): string | null {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return null;
  const root = resolve('public');
  const file = resolve(root, `.${path}`);
  return file.startsWith(root + sep) && existsSync(file) && statSync(file).isFile() ? path : null;
}
