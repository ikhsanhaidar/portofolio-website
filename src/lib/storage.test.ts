import test from 'node:test';
import assert from 'node:assert/strict';
import { safeGet, safeSet } from './storage.ts';

test('safeGet/safeSet menelan SecurityError', () => {
  const blocked = () => {
    throw new DOMException('blocked', 'SecurityError');
  };
  assert.equal(safeGet(blocked as never, 'k'), null);
  assert.doesNotThrow(() => safeSet(blocked as never, 'k', 'v'));
});
