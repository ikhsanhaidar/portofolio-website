import test from 'node:test';
import assert from 'node:assert/strict';

process.env.SITE_URL = 'https://portfolio-check.pages.dev';
const { buildMetadata } = await import('./metadata.ts');

test('halaman yang bisa diindeks mendapat canonical absolut', () => {
  const meta = buildMetadata({ path: '/projects/pestguard/' });
  assert.equal(meta.alternates?.canonical, 'https://portfolio-check.pages.dev/projects/pestguard/');
  assert.deepEqual(meta.robots, { index: true, follow: true });
});

test('halaman noindex mengosongkan canonical warisan layout secara eksplisit', () => {
  const meta = buildMetadata({ path: '/404.html', noindex: true });
  assert.ok(meta.alternates, 'alternates harus ada agar menimpa milik layout');
  assert.equal(meta.alternates.canonical, null);
  assert.deepEqual(meta.robots, { index: false, follow: false });
});
