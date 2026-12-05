import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveSiteUrl } from './site-url.mjs';

test('nilai kosong menghasilkan undefined', () => {
  assert.equal(resolveSiteUrl(''), undefined);
  assert.equal(resolveSiteUrl(undefined), undefined);
});

test('origin pages.dev yang valid dikembalikan apa adanya', () => {
  assert.equal(resolveSiteUrl('https://portfolio-check.pages.dev'), 'https://portfolio-check.pages.dev');
});

test('nilai placeholder atau tidak aman ditolak', () => {
  for (const value of [
    'http://localhost:4321',
    'https://example.com',
    'https://invalid',
    'https://127.0.0.1',
    'https://portfolio-check.pages.dev/path',
  ]) {
    assert.throws(() => resolveSiteUrl(value), { message: /^SITE_URL harus origin HTTPS/ }, value);
  }
});
