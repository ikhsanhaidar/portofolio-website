import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { launchOptions } from './browser.mjs';
import { portfolio as p, certificateFiles, organizationLogos } from '../src/data/portfolio.ts';

const origin = process.env.SMOKE_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch(launchOptions);
const results = [],
  errors = [];
let page;
await mkdir('artifacts', { recursive: true });
const record = name => {
  results.push({ check: name, pass: true });
  console.log(`PASS: ${name}`);
};
const observe = page => {
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text());
  });
};
const audit = async label => {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter(a => a.effect?.getTiming().iterations !== Infinity)
        .map(a => a.finished.catch(() => {})),
    ),
  );
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
    false,
    `${label}: page overflow`,
  );
  assert.equal(
    await page.evaluate(() =>
      [...document.querySelectorAll('dialog[open], .journey-console')]
        .filter(el => el.getBoundingClientRect().width > 0)
        .some(el => el.scrollWidth > el.clientWidth + 1),
    ),
    false,
    `${label}: dialog or console overflow`,
  );
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  assert.deepEqual(
    axe.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, message: n.failureSummary })) })),
    [],
    label,
  );
};
try {
  for (const width of [360, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 360 ? 800 : 1000 },
      reducedMotion: 'no-preference',
      hasTouch: true,
    });
    page = await context.newPage();
    observe(page);
    await page.goto(origin, { waitUntil: 'networkidle' });
    const intro = page.locator('[data-journey-intro]'),
      adventure = page.locator('[data-adventure]'),
      panel = page.locator('[data-journey-panel]'),
      map = page.locator('[data-journey-map]');
    assert(await intro.isVisible());
    assert(await page.getByRole('heading', { name: p.journey.intro }).isVisible());
    await audit(`Intro ${width}`);
    await page.screenshot({ path: `artifacts/journey-intro-${width}.png` });
    await intro.locator('[data-direct-portfolio]').click();
    assert(!(await adventure.isVisible()));
    assert(!(await intro.isVisible()));
    assert.equal(await page.locator('html').getAttribute('data-portfolio-mode'), 'normal');
    assert.equal(await page.locator('[data-background-canvas]').getAttribute('data-state'), 'paused');
    assert(!(await page.locator('[data-background-toggle]').isVisible()));
    const staticFrame = await page.locator('canvas').evaluate(el => el.toDataURL());
    await page.mouse.move(150, 150);
    await page.waitForTimeout(100);
    assert.equal(await page.locator('canvas').evaluate(el => el.toDataURL()), staticFrame);
    await page.reload();
    assert(!(await intro.isVisible()), 'Remember the normal-mode choice');
    assert(await page.locator('.hero h1').isVisible());
    await audit(`Normal ${width}`);
    await page.screenshot({ path: `artifacts/journey-normal-${width}.png` });
    record(`Opening choice, static normal mode, and persistence at ${width}px`);
    await page.locator('[data-journey-launch] [data-start-journey]').click();
    assert(await adventure.isVisible());
    assert(await map.evaluate(el => el === document.activeElement));
    assert.equal(await page.locator('.checkpoint-landmark').count(), 6, 'All six landmarks survive rendering');
    assert.equal(await page.locator('[data-background-canvas]').getAttribute('data-state'), 'running');
    await audit(`Map ${width}`);
    await page.screenshot({ path: `artifacts/journey-map-${width}.png` });
    await map.press('ArrowRight');
    assert.equal(await page.locator('[data-journey-player]').getAttribute('data-walking'), 'true');
    await page.waitForFunction(() => document.querySelector('[data-adventure]').dataset.checkpoint === 'experience');
    await map.press('Enter');
    assert(await panel.isVisible());
    assert.equal(await panel.locator('[data-panel-content="experience"] article').count(), 4);
    for (const x of p.experiences) assert(await panel.getByRole('heading', { name: x.role, exact: true }).isVisible());
    await audit(`Experience ${width}`);
    await page.screenshot({ path: `artifacts/journey-experience-${width}.png` });
    // Native dialog traps focus and Escape returns it to the opener.
    await panel.locator('[data-close-panel]').focus();
    await page.keyboard.press('Shift+Tab');
    assert(await panel.evaluate(el => el.contains(document.activeElement)));
    await page.keyboard.press('Escape');
    assert(!(await panel.isVisible()));
    assert(await map.evaluate(el => el === document.activeElement));
    await map.press('ArrowLeft');
    await page.waitForFunction(() => document.querySelector('[data-adventure]').dataset.checkpoint === 'home');
    await map.press('ArrowLeft');
    assert.equal(await adventure.getAttribute('data-checkpoint'), 'home');
    record(`ArrowLeft/ArrowRight walking, Enter, Escape, boundaries, and focus at ${width}px`);
    for (let i = 0; i < p.journey.checkpoints.length; i++) {
      const checkpoint = p.journey.checkpoints[i];
      await page.locator(`[data-quick-checkpoint="${i}"]`).click();
      await page.waitForFunction(
        id =>
          document.querySelector('[data-adventure]').dataset.checkpoint === id &&
          !document.querySelector('[data-enter-checkpoint]').disabled,
        checkpoint.id,
      );
      await page.locator('[data-enter-checkpoint]').click();
      assert.equal(await page.locator('#journey-panel-title').textContent(), checkpoint.title);
      const content = panel.locator(`[data-panel-content="${checkpoint.id}"]`);
      assert(await content.isVisible());
      if (checkpoint.id === 'projects') {
        assert.equal(await content.locator('article').count(), 6);
        assert.equal(await content.locator('img').count(), 5);
      }
      if (checkpoint.id === 'research') {
        assert(await content.getByRole('heading', { name: p.thesis.title }).isVisible());
        assert(await content.getByRole('heading', { name: p.publication.title }).isVisible());
      }
      if (checkpoint.id === 'contact') {
        assert.equal(await content.locator(`a[href="mailto:${p.contact.email}"]`).count(), 2);
        assert.equal(await content.locator(`a[href="${p.contact.linkedin}"]`).count(), 1);
      }
      await audit(`${checkpoint.title} panel ${width}`);
      await panel.locator('[data-close-panel]').click();
    }
    assert.equal(await page.locator('[data-visited-status]').textContent(), '6 / 6 EXPLORED');
    // Mouse controls, touch buttons and actual browser touch swipe.
    await page.locator('[data-walk="-1"]').tap();
    await page.waitForFunction(() => document.querySelector('[data-adventure]').dataset.checkpoint === 'skills');
    await map.scrollIntoViewIfNeeded();
    const bounds = await map.boundingBox();
    const cdp = await context.newCDPSession(page);
    const startX = bounds.x + Math.min(180, bounds.width - 30),
      touchY = bounds.y + 245;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: startX, y: touchY }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: startX - 90, y: touchY }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForFunction(() => document.querySelector('[data-adventure]').dataset.checkpoint === 'contact');
    await map.focus();
    await map.press('ArrowRight');
    assert.equal(await adventure.getAttribute('data-checkpoint'), 'contact');
    await page.locator('[data-enter-checkpoint]').click();
    await panel.locator('[data-normal-portfolio]').click();
    assert(!(await adventure.isVisible()));
    assert(!(await panel.isVisible()));
    record(`All six data-backed panels, mouse, touch swipe, and Back button at ${width}px`);
    await page.locator('[data-journey-launch] [data-start-journey]').click();
    if (width === 360) await page.locator('[data-menu-toggle]').click();
    await page.locator('#main-nav a[href="/#work"]').click();
    assert(!(await adventure.isVisible()));
    assert.equal(new URL(page.url()).hash, '#work');
    // Reduced motion still allows checkpoint navigation, with no walking frames.
    await page.locator('[data-journey-launch] [data-start-journey]').click();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await map.focus();
    await map.press('ArrowRight');
    assert.equal(await page.locator('[data-journey-player]').getAttribute('data-walking'), 'false');
    await map.press('Enter');
    assert(await panel.isVisible());
    await page.keyboard.press('Escape');
    await audit(`Reduced motion ${width}`);
    const loaded = await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map(async img => {
          img.loading = 'eager';
          await img.decode().catch(() => {});
        }),
      );
      return [...document.images].filter(img => !img.naturalWidth).map(img => img.src);
    });
    assert.deepEqual(loaded, []);
    const identifiers = await page.locator('[id]').evaluateAll(els => els.map(el => el.id));
    assert(!/[ÃÂ]|â€|â†/.test(await page.locator('body').textContent()), 'No corrupted UTF-8 labels');
    assert.equal(identifiers.length, new Set(identifiers).size, 'No duplicate IDs');
    record(`Header navigation, reduced motion, all images, unique IDs at ${width}px`);
    await context.close();
  }
  const skipContext = await browser.newContext();
  page = await skipContext.newPage();
  observe(page);
  await page.goto(origin);
  await page.locator('[data-journey-intro] [data-normal-portfolio]').click();
  assert(!(await page.locator('[data-journey-intro]').isVisible()));
  assert(await page.locator('.hero h1').isVisible());
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  // Intro dibuka oleh journey.ts setelah hidrasi; tunggu dulu agar Escape benar-benar menguji penutupannya.
  await page.locator('[data-journey-intro]').waitFor({ state: 'visible' });
  await page.keyboard.press('Escape');
  assert(!(await page.locator('[data-journey-intro]').isVisible()));
  await page.evaluate(() => sessionStorage.clear());
  await page.goto(`${origin}/#research`);
  assert(!(await page.locator('[data-journey-intro]').isVisible()), 'Deep links bypass the intro');
  record('Skip button, intro Escape, and direct section URLs');
  await skipContext.close();
  for (const failure of ['disabled', 'blocked-bundle', 'storage-unavailable']) {
    const context = await browser.newContext({
      javaScriptEnabled: failure !== 'disabled',
      viewport: { width: 360, height: 800 },
    });
    page = await context.newPage();
    if (failure === 'blocked-bundle')
      await page.route('**/*', route =>
        route.request().resourceType() === 'script' ? route.abort() : route.continue(),
      );
    if (failure === 'storage-unavailable')
      await page.addInitScript(() =>
        Object.defineProperty(window, 'sessionStorage', {
          get() {
            throw new Error('Unavailable storage');
          },
        }),
      );
    await page.goto(origin);
    if (failure === 'storage-unavailable') {
      await page.locator('[data-journey-intro] [data-direct-portfolio]').click();
    }
    assert(await page.locator('.hero h1').isVisible());
    assert(!(await page.locator('[data-journey-intro]').isVisible()));
    assert.equal(await page.locator('.featured-project').count(), 3);
    await page.locator('[data-credential-evidence]').first().locator('summary').click();
    assert(
      await page
        .locator('[data-credential-evidence]')
        .first()
        .evaluate(el => el.open),
    );
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await context.close();
    record(`Progressive fallback: ${failure}`);
  }
  assert.equal(Object.keys(certificateFiles).length, 28);
  assert.equal(Object.keys(organizationLogos).length, 9);
  assert.equal(
    p.credentials.some(x => x.issuer?.includes('PIJAK')),
    false,
  );
  assert.equal(p.projects.filter(x => x.cover).length, 5);
  assert.equal(p.projects.find(x => x.slug === 'museum-catur').repositoryUrl, null);
  assert.deepEqual(errors, []);
  record('28 proofs, 9 logos, 5 implementation images, PIJAK removal, private museum repository, no console errors');
  await writeFile(
    'artifacts/journey-results.json',
    JSON.stringify({ date: new Date().toISOString(), browser: browser.version(), origin, results }, null, 2),
  );
  console.log(`PASS: ${results.length} journey check groups.`);
} catch (error) {
  await page?.screenshot({ path: 'artifacts/journey-failure.png' }).catch(() => {});
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser.close();
}
