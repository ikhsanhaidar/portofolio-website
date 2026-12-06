/** Review focus: situs tetap utuh tanpa JavaScript dan saat localStorage tidak tersedia. Jalankan `npm run preview` dulu. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { launchOptions } from './browser.mjs';
import { portfolio as p } from '../src/data/portfolio.ts';

const origin = process.env.SMOKE_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch(launchOptions);
try {
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await noJs.newPage();
  const projectPath = `/projects/${p.projects.find(x => x.visible && x.detailPage).slug}/`;
  for (const path of ['/', '/about/', projectPath]) {
    await page.goto(`${origin}${path}`, { waitUntil: 'load' });
    assert(await page.locator('h1').first().isVisible(), `Tanpa JS ${path}: h1 terlihat`);
    for (const label of p.nav.map(n => n.label)) {
      assert(
        await page.getByRole('link', { name: label, exact: true }).first().isVisible(),
        `Tanpa JS ${path}: tautan ${label} terlihat`,
      );
    }
    assert.equal(
      (await page.locator('[data-loader]').count()) === 0 || !(await page.locator('[data-loader]').isVisible()),
      true,
      `Tanpa JS ${path}: loader tidak menutupi layar`,
    );
    assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(255, 255, 255)');
  }
  // Playground tanpa JS: semua bab terbaca berurutan, tiap bab dengan fotonya; tombol NEXT tidak tampil.
  await page.goto(`${origin}/story/`, { waitUntil: 'load' });
  const chapters = page.locator('.story-chapter');
  assert.equal(await chapters.count(), p.story.chapters.length);
  for (let i = 0; i < p.story.chapters.length; i++) {
    await chapters.nth(i).scrollIntoViewIfNeeded();
    assert(await chapters.nth(i).locator('.story-title').isVisible(), `Tanpa JS /story/: judul bab ${i + 1} terlihat`);
  }
  assert.equal(await page.locator('.story-next').isVisible(), false);
  console.log('PASS: JavaScript disabled — /, /about/, project, /story/: h1 and navigation visible; no loader cover.');
  await noJs.close();

  const blocked = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await blocked.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new DOMException('blocked', 'SecurityError');
    };
    Storage.prototype.setItem = () => {
      throw new DOMException('blocked', 'SecurityError');
    };
  });
  const errors = [];
  const page2 = await blocked.newPage();
  page2.on('pageerror', error => errors.push(error.message));
  page2.on('console', message => {
    if (message.type() === 'error' && !message.text().includes('status of 404')) errors.push(message.text());
  });
  await page2.goto(origin, { waitUntil: 'networkidle' });
  assert(await page2.locator('h1').isVisible());
  // Intro boleh diputar tiap kunjungan (sessionStorage tak bisa ditulis), tetapi harus selesai tanpa error.
  await page2.waitForFunction(() => 'introDone' in document.documentElement.dataset, null, { timeout: 15000 });
  await page2.locator('[data-view-toggle="list"]').click();
  assert.equal(await page2.locator('[data-view]').first().getAttribute('data-view'), 'list');
  await page2.locator('[data-theme-toggle]').click();
  assert.equal(await page2.locator('html').getAttribute('data-theme'), 'dark');
  await page2.goto(`${origin}/about/`, { waitUntil: 'networkidle' });
  assert(await page2.locator('h1').first().isVisible());
  assert.deepEqual(errors, [], 'storage diblokir: tidak boleh ada error halaman');
  console.log('PASS: storage blocked — intro, LIST toggle, theme toggle work without errors.');
  await blocked.close();
} finally {
  await browser.close();
}
