/** Pemeriksaan kecil pada build produksi; jalankan npm run preview dahulu. */
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { launchOptions } from './browser.mjs';
import { portfolio as p, certificateFiles } from '../src/data/portfolio.ts';
import { resolveSiteUrl } from '../src/lib/site-url.mjs';

const origin = process.env.SMOKE_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch(launchOptions);
const results = [];
const errors = [];
const externalRequests = new Set();
await mkdir('artifacts', { recursive: true });
const routes = [
  '/',
  ...p.projects.filter(project => project.visible && project.detailPage).map(project => `/projects/${project.slug}/`),
  '/404.html',
];
const context = await browser.newContext({ reducedMotion: 'reduce' });
context.setDefaultTimeout(10000);
context.setDefaultNavigationTimeout(20000);
await context.addInitScript(() => {
  if (!sessionStorage.getItem('portfolio-mode')) sessionStorage.setItem('portfolio-mode', 'normal');
});
const page = await context.newPage();
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => {
  if (message.type() === 'error' && !message.text().includes('status of 404')) errors.push(message.text());
});
page.on('request', request => {
  if (!request.url().startsWith(origin)) externalRequests.add(request.url());
});

try {
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    for (const route of routes) {
      const response = await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
      assert(
        response && (response.ok() || (route === '/404.html' && response.status() === 404)),
        `${route}: HTTP response`,
      );
      await page.evaluate(() => document.fonts.ready);
      // Muat thumbnail lazy untuk benar-benar memeriksa file, termasuk yang ada di details.
      await page.evaluate(async () => {
        await Promise.all(
          [...document.images].map(async img => {
            img.loading = 'eager';
            await img.decode().catch(() => {});
          }),
        );
      });
      const issues = await page.evaluate(() => {
        const overflows = [...document.querySelectorAll('main *,header *,footer *')]
          .filter(el => {
            const r = el.getBoundingClientRect();
            const s = getComputedStyle(el);
            return r.width > 0 && s.position !== 'absolute' && (r.right > innerWidth + 1 || r.left < -1);
          })
          .map(el => `${el.tagName}.${el.className}`);
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          overflows,
          broken: [...document.images].filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src),
          placeholders: [...document.querySelectorAll('a')]
            .filter(a => a.getAttribute('href') === '#' || !a.getAttribute('href'))
            .map(a => a.textContent),
        };
      });
      assert.equal(issues.overflow, false, `${route} overflows at ${width}px: ${issues.overflows.join(', ')}`);
      assert.deepEqual(issues.broken, [], `${route}: broken images`);
      assert.deepEqual(issues.placeholders, [], `${route}: placeholder links`);
      const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      assert.deepEqual(
        audit.violations.map(v => ({ id: v.id, impact: v.impact, elements: v.nodes.map(n => n.target) })),
        [],
        `${route}: automated accessibility at ${width}px`,
      );
      if (route === '/') await page.screenshot({ path: `artifacts/home-${width}.png`, fullPage: true });
      if (width === 1440 && route.includes('supportops'))
        await page.screenshot({ path: 'artifacts/project-desktop.png', fullPage: true });
      results.push({ route, width, overflow: false, brokenImages: 0, axeViolations: 0 });
    }
    console.log(`PASS: seven routes at ${width}px; no overflow, broken images, or axe violations.`);
  }

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(origin);
  const menu = page.locator('[data-menu-toggle]');
  const nav = page.locator('#main-nav');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  await menu.focus();
  await page.keyboard.press('Enter');
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  assert.equal(await nav.isVisible(), true);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), p.nav[0].label);
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await menu.evaluate(el => document.activeElement === el), true);
  await menu.click();
  await nav.getByRole('link', { name: p.nav[0].label, exact: true }).click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(new URL(page.url()).hash, '#work');
  await menu.click();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  assert.equal(await nav.evaluate(el => el.contains(document.activeElement)), false, 'Tab must leave navigation');
  await menu.click();
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.setViewportSize({ width: 360, height: 800 });
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  results.push({
    check: 'Mobile menu: Enter, Tab, Escape, focus return, anchor dismissal, no trap, resize',
    pass: true,
  });

  await page.goto(origin);
  assert.equal(await page.locator(`.contact-section a[href="mailto:${p.contact.email}"]`).count(), 2);
  assert.equal(
    await page
      .locator(`.hero a[href="${p.contact.linkedin}"], .contact-section a[href="${p.contact.linkedin}"]`)
      .count(),
    2,
  );
  const cvExists = existsSync(`public${p.profile.cv}`);
  assert.equal(await page.locator('.hero a[download]').count(), cvExists ? 1 : 0);
  if (cvExists) {
    const cvResponse = await page.request.get(`${origin}${p.profile.cv}`);
    assert(cvResponse.ok());
    assert.deepEqual(await cvResponse.body(), await readFile(`public${p.profile.cv}`));
    const source = ['inputs/cv.pdf', 'inputs/CV - Mohamad Ikhsan Haidar.pdf'].find(existsSync);
    if (source)
      assert.deepEqual(await cvResponse.body(), await readFile(source), 'Public CV must preserve original bytes');
  }
  const portraitExists = existsSync(`public${p.profile.portrait.src}`);
  assert.equal(await page.locator('.portrait-fallback').count(), portraitExists ? 0 : 1);
  assert.equal(
    await page.locator('.writing-entry').count(),
    p.writing.entries.filter(e => e.visible && e.published && e.url && e.title.trim()).length,
  );
  const html = await page.content();
  assert(!/TODO|example\.com|20 hours|20 jam|whatsapp:|tel:/i.test(html));
  for (const email of html.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []) assert.equal(email, p.contact.email);
  const canonical = (await page.locator('link[rel=canonical]').count())
    ? await page.locator('link[rel=canonical]').getAttribute('href')
    : null;
  if (!canonical) {
    assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'noindex, nofollow');
    assert.equal(existsSync('out/sitemap.xml'), false);
    assert.equal(await page.locator('meta[property="og:url"]').count(), 0);
  } else {
    assert(canonical.startsWith('https://'));
    const sitemap = await page.request.get(`${origin}/sitemap.xml`);
    assert(sitemap.ok());
  }
  results.push({ check: 'Contacts, conditional CV/portrait/writing, metadata, unpublished fields', pass: true });

  for (const item of Object.values(certificateFiles)) {
    assert(existsSync(`public${item.src}`), `Missing certificate: ${item.id}`);
    assert(existsSync(`public${item.image.src}`), `Missing certificate thumbnail: ${item.id}`);
    const source = `certificate/${item.sourceFile}`;
    if (existsSync(source))
      assert.deepEqual(
        await readFile(`public${item.src}`),
        await readFile(source),
        `Certificate original changed: ${item.id}`,
      );
  }
  const groups = page.locator('[data-credential-evidence]');
  assert.equal(await groups.count(), p.credentials.filter(c => c.visible && c.evidence.length > 0).length);
  for (const group of await groups.all()) {
    await group.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert.equal(await group.evaluate(el => el.open), true);
    for (const link of await group.locator('[data-certificate-link]').all()) assert.equal(await link.isVisible(), true);
    await group.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert.equal(await group.evaluate(el => el.open), false);
  }
  assert.equal(await page.locator('.experience-certificate').count(), 2);
  await groups.first().locator('summary').click();
  const expandedAudit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  assert.deepEqual(
    expandedAudit.violations.map(v => v.id),
    [],
    'Expanded certificate accessibility',
  );
  await page.locator('#credentials').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'artifacts/certificates-mobile.png', fullPage: false });
  results.push({
    check: `${Object.keys(certificateFiles).length} original evidence files preserved, thumbnails, keyboard disclosure, experience proof, expanded accessibility`,
    pass: true,
  });

  const localResources = new Set();
  for (const route of routes) {
    await page.goto(`${origin}${route}`);
    const targets = await page
      .locator('a[href], img[src], script[src], link[href]')
      .evaluateAll(els => els.map(el => el.getAttribute('href') || el.getAttribute('src')).filter(Boolean));
    for (const target of targets) {
      const url = new URL(target, page.url());
      if (url.origin !== origin) continue;
      localResources.add(url.pathname);
      if (url.hash && url.pathname === new URL(page.url()).pathname)
        assert.equal(
          await page.locator(`[id="${decodeURIComponent(url.hash.slice(1))}"]`).count(),
          1,
          `Missing anchor: ${target}`,
        );
    }
  }
  for (const resource of localResources) {
    const response = await page.request.get(`${origin}${resource}`);
    assert(
      response.ok() || (resource === '/404.html' && response.status() === 404),
      `Local resource failed: ${resource} (${response.status()})`,
    );
  }
  const notFound = await page.goto(`${origin}/a-route-that-does-not-exist/`);
  assert.equal(notFound.status(), 404);
  assert.equal(await page.getByRole('heading', { name: p.labels.notFound }).count(), 1);
  results.push({ check: `${localResources.size} local resources and real 404 routing`, pass: true });

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const plain = await noJs.newPage();
  await plain.goto(origin);
  assert.equal(await plain.getByRole('navigation').isVisible(), true);
  assert.equal(await plain.locator('.featured-project').count(), 3);
  assert.equal(await plain.getByRole('heading', { level: 1 }).isVisible(), true);
  await plain.locator('[data-credential-evidence]').first().locator('summary').click();
  assert.equal(
    await plain
      .locator('[data-credential-evidence]')
      .first()
      .evaluate(el => el.open),
    true,
  );
  assert.equal(await plain.locator('[data-background-toggle]').isVisible(), false);
  await noJs.close();
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  assert.equal(resolveSiteUrl(''), undefined);
  for (const value of ['http://localhost:4321', 'https://example.com', 'https://invalid', 'https://127.0.0.1'])
    assert.throws(() => resolveSiteUrl(value));
  assert.deepEqual(errors, []);
  assert.deepEqual([...externalRequests], []);
  results.push({
    check: 'No-JS navigation/content, reduced motion, URL validation, no console errors or remote runtime requests',
    pass: true,
  });

  await page.goto(origin);
  assert.equal(await page.locator('[data-background-canvas]').getAttribute('data-state'), 'reduced');
  assert.equal(await page.locator('[data-background-toggle]').isVisible(), false);
  const stillFrame = await page.locator('canvas').evaluate(el => el.toDataURL());
  await page.mouse.move(250, 100);
  await page.waitForTimeout(100);
  assert.equal(
    await page.locator('canvas').evaluate(el => el.toDataURL()),
    stillFrame,
    'Reduced motion must stay static',
  );
  const animated = await browser.newContext({
    reducedMotion: 'no-preference',
    viewport: { width: 1440, height: 1000 },
  });
  animated.setDefaultTimeout(10000);
  await animated.addInitScript(() => sessionStorage.setItem('portfolio-mode', 'interactive'));
  const motionPage = await animated.newPage();
  motionPage.on('pageerror', error => errors.push(error.message));
  await motionPage.goto(origin, { waitUntil: 'networkidle' });
  const canvas = motionPage.locator('[data-background-canvas]');
  const toggle = motionPage.locator('[data-background-toggle]');
  assert.equal(await canvas.getAttribute('data-state'), 'running');
  const firstFrame = await canvas.evaluate(el => el.toDataURL());
  await motionPage.mouse.move(710, 390);
  await motionPage.waitForTimeout(180);
  assert.notEqual(await canvas.evaluate(el => el.toDataURL()), firstFrame, 'Background should animate');
  assert(
    await canvas.evaluate(el => el.getContext('2d').getImageData(710, 390, 1, 1).data[3] > 0),
    'Pointer glow should be drawn',
  );
  await motionPage.screenshot({ path: 'artifacts/dark-animated-desktop.png' });
  await toggle.click();
  assert.equal(await canvas.getAttribute('data-state'), 'paused');
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
  const pausedFrame = await canvas.evaluate(el => el.toDataURL());
  await motionPage.mouse.move(900, 700);
  await motionPage.waitForTimeout(120);
  assert.equal(await canvas.evaluate(el => el.toDataURL()), pausedFrame, 'Paused background must not react');
  await toggle.click();
  assert.equal(await canvas.getAttribute('data-state'), 'running');
  await motionPage.emulateMedia({ reducedMotion: 'reduce' });
  await motionPage.waitForFunction(
    () => document.querySelector('[data-background-canvas]')?.getAttribute('data-state') === 'reduced',
  );
  assert.equal(await toggle.isVisible(), false);
  await motionPage.emulateMedia({ reducedMotion: 'no-preference' });
  await motionPage.waitForFunction(
    () => document.querySelector('[data-background-canvas]')?.getAttribute('data-state') === 'running',
  );
  await toggle.click();
  await motionPage.emulateMedia({ reducedMotion: 'reduce' });
  await motionPage.waitForFunction(
    () => document.querySelector('[data-background-canvas]')?.getAttribute('data-state') === 'reduced',
  );
  assert.equal(await motionPage.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(9, 13, 11)');
  assert.equal(await motionPage.evaluate(() => getComputedStyle(document.body).cursor), 'auto');
  await motionPage.setViewportSize({ width: 1440, height: 1000 });
  await motionPage.locator('#credentials').scrollIntoViewIfNeeded();
  await motionPage.evaluate(async () => {
    await Promise.all(
      [...document.images].map(async img => {
        img.loading = 'eager';
        await img.decode().catch(() => {});
      }),
    );
  });
  await motionPage.screenshot({ path: 'artifacts/certificates-desktop.png' });
  await animated.close();
  assert.deepEqual(errors, []);
  results.push({
    check: 'Dark theme, animated pointer background, pause/resume, live reduced-motion preference, native cursor',
    pass: true,
  });
  await writeFile(
    'artifacts/smoke-results.json',
    JSON.stringify({ date: new Date().toISOString(), browser: browser.version(), results }, null, 2),
  );
  console.log(`PASS: ${results.length} check groups. Screenshots and JSON results in artifacts/.`);
} catch (error) {
  await page.screenshot({ path: 'artifacts/smoke-failure.png', fullPage: true }).catch(() => {});
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser.close();
}
