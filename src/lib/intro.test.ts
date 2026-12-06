import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldPlayIntro, splitChars } from './intro.ts';

test('shouldPlayIntro sekali per sesi, tidak pernah di reduced motion', () => {
  assert.equal(shouldPlayIntro(null, false), true);
  assert.equal(shouldPlayIntro('1', false), false);
  assert.equal(shouldPlayIntro(null, true), false);
});

test('splitChars mempertahankan spasi sebagai NBSP', () => {
  assert.deepEqual(splitChars('Of Ik'), ['O', 'f', ' ', 'I', 'k']);
});
