import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { compareBuilds } from './compare-builds.mjs';

const page = h2 =>
  `<!doctype html><html><head><title>T</title></head><body><h1 id="a">Hi</h1><h2>${h2}</h2><a href="/">x</a><img src="/i.webp" alt=""><script>const s = "<a href='/'>";</script></body></html>`;

async function fixture(h2) {
  const dir = await mkdtemp(join(tmpdir(), 'cmp-'));
  await mkdir(join(dir, 'projects/one'), { recursive: true });
  await writeFile(join(dir, 'index.html'), page(h2));
  await writeFile(join(dir, 'projects/one/index.html'), page('Same'));
  return dir;
}

test('identical builds report no differences', async () => {
  assert.deepEqual(await compareBuilds(await fixture('Work'), await fixture('Work')), []);
});

test('a differing h2 is reported for that route only', async () => {
  const diffs = await compareBuilds(await fixture('Work'), await fixture('Other'));
  assert.equal(diffs.length, 1);
  assert.match(diffs[0], /^\/ .*headings/);
});

test('CLI exits 1 on differences and 0 when identical', async () => {
  const same = spawnSync(process.execPath, ['scripts/compare-builds.mjs', await fixture('A'), await fixture('A')]);
  assert.equal(same.status, 0);
  const diff = spawnSync(process.execPath, ['scripts/compare-builds.mjs', await fixture('A'), await fixture('B')]);
  assert.equal(diff.status, 1);
});
