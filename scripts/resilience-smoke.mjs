/** Review focus: situs tetap utuh tanpa JavaScript dan saat sessionStorage tidak tersedia. Jalankan `npm run preview` dulu. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { launchOptions } from './browser.mjs';

const origin = process.env.SMOKE_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch(launchOptions);
try {
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await noJs.newPage();
  await page.goto(origin, { waitUntil: 'load' });
  assert(await page.locator('.hero h1').isVisible(), 'Tanpa JS: judul hero harus terlihat');
  assert(await page.locator('#main-nav').isVisible(), 'Tanpa JS: navigasi harus terlihat');
  assert.equal(await page.locator('[data-menu-toggle]').getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('dialog[open]').count(), 0, 'Tanpa JS: tidak ada dialog yang menutupi konten');
  console.log('PASS: JavaScript disabled — hero, navigation visible; no open dialog.');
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
    if (message.type() === 'error') errors.push(message.text());
  });
  await page2.goto(origin, { waitUntil: 'networkidle' });
  assert.equal(await page2.locator('html').getAttribute('data-portfolio-mode'), 'normal');
  assert(await page2.locator('.hero h1').isVisible());
  assert.deepEqual(errors, [], 'sessionStorage diblokir: tidak boleh ada error halaman');
  console.log('PASS: sessionStorage blocked — falls back to normal mode without errors.');
  await blocked.close();
} finally {
  await browser.close();
}
