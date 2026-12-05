/** Salin ../public ke ./public selama next-app hidup berdampingan dengan Astro. Dihapus saat cutover. */
import { cp, rm } from 'node:fs/promises';

await rm('public', { recursive: true, force: true });
await cp('../public', 'public', { recursive: true });
console.log('public/ synced from ../public');
