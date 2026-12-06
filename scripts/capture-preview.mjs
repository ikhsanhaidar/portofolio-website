import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await page.goto('http://127.0.0.1:4321', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/hero-desktop.png' });
  await page.locator('#work').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'artifacts/work-desktop.png' });
  await page.goto('http://127.0.0.1:4321/about/', { waitUntil: 'networkidle' });
  await page.locator('#credentials').evaluate(el => el.scrollIntoView({ block: 'start' }));
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map(async img => {
        img.loading = 'eager';
        await img.decode().catch(() => {});
      }),
    );
  });
  await page.screenshot({ path: 'artifacts/certificates-desktop.png' });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('http://127.0.0.1:4321', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/hero-mobile.png' });
  await page.locator('#work').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'artifacts/work-mobile.png' });
  console.log('Five viewport screenshots captured.');
} finally {
  await browser.close();
}
