import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveViewMode } from './view-mode.ts';

test('resolveViewMode default grid', () => {
  assert.equal(resolveViewMode(null), 'grid');
  assert.equal(resolveViewMode('list'), 'list');
  assert.equal(resolveViewMode('x'), 'grid');
});
