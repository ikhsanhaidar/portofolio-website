import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { publicAsset } from './assets.ts';

test('publicAsset menolak path yang hilang, eksternal, atau keluar dari public/', () => {
  for (const value of [
    '/images/does-not-exist.webp',
    '//evil.example/x',
    '../outside',
    'relative.png',
    null,
    undefined,
    '',
  ]) {
    assert.equal(publicAsset(value), null, String(value));
  }
});

test('publicAsset mengembalikan path untuk file yang ada di public/', () => {
  assert.ok(existsSync('public/favicon.svg'), 'jalankan sync-public dulu');
  assert.equal(publicAsset('/favicon.svg'), '/favicon.svg');
});
