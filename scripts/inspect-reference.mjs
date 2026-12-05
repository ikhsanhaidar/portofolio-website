import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
try {
  await page.goto('https://darpanjain.com/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.screenshot({ path: 'artifacts/reference-desktop.png', fullPage: false });
  const observed = await page.evaluate(() => ({
    title: document.title,
    headings: [...document.querySelectorAll('h1,h2')].slice(0, 7).map(el => ({
      text: el.textContent,
      font: getComputedStyle(el).fontFamily,
      size: getComputedStyle(el).fontSize,
    })),
    body: {
      background: getComputedStyle(document.body).backgroundColor,
      font: getComputedStyle(document.body).fontFamily,
    },
  }));
  await page.setViewportSize({ width: 360, height: 800 });
  await page.screenshot({ path: 'artifacts/reference-mobile.png', fullPage: false });
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  if (await menu.isVisible()) {
    await menu.click();
    await page.screenshot({ path: 'artifacts/reference-menu.png' });
  }
  await writeFile('artifacts/reference-observations.json', JSON.stringify(observed, null, 2));
  console.log(JSON.stringify(observed, null, 2));
} finally {
  await browser.close();
}
