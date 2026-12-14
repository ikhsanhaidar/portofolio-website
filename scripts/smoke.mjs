/** Pemeriksaan kecil pada build produksi; jalankan npm run preview dahulu. */
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { launchOptions } from './browser.mjs';
import { portfolio as p, certificateFiles, ABOUT_ANCHORS } from '../src/data/portfolio.ts';
import { resolveSiteUrl } from '../src/lib/site-url.mjs';
import { getDetailProjects } from '../src/lib/projects.ts';

const origin = process.env.SMOKE_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch(launchOptions);
const results = [];
const errors = [];
const externalRequests = new Set();
await mkdir('artifacts', { recursive: true });
const routes = [
  '/',
  '/about/',
  '/story/',
  ...p.projects.filter(project => project.visible && project.detailPage).map(project => `/projects/${project.slug}/`),
  '/404.html',
];
const context = await browser.newContext({ reducedMotion: 'reduce' });
context.setDefaultTimeout(10000);
context.setDefaultNavigationTimeout(20000);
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
    console.log(`PASS: ${routes.length} routes at ${width}px; no overflow, broken images, or axe violations.`);
  }

  // Mode gelap: axe pada beranda dan About di tiga lebar.
  await page.evaluate(() => localStorage.setItem('theme', 'dark'));
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    for (const route of ['/', '/about/']) {
      await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark', `${route}: tema gelap aktif`);
      const dark = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      assert.deepEqual(
        dark.violations.map(v => ({ id: v.id, impact: v.impact, elements: v.nodes.map(n => n.target) })),
        [],
        `${route}: axe mode gelap di ${width}px`,
      );
      results.push({ route, width, theme: 'dark', axeViolations: 0 });
    }
  }
  console.log('PASS: dark mode axe on / and /about/ at 360/768/1440px.');
  await page.evaluate(() => localStorage.removeItem('theme'));

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(origin);
  for (const item of p.nav)
    assert.equal(await page.getByRole('link', { name: item.label, exact: true }).first().isVisible(), true);
  assert.equal(await page.locator('[data-menu-toggle]').count(), 0);
  assert.equal(await page.locator('.site-header').evaluate(el => getComputedStyle(el).mixBlendMode), 'difference');
  const toggle = page.locator('[data-theme-toggle]');
  await toggle.focus();
  assert.notEqual(await toggle.evaluate(el => getComputedStyle(el).outlineStyle), 'none', 'Fokus terlihat');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark', 'Tema bertahan');
  assert.equal(await page.locator('footer a[download]').count(), 1);
  assert.equal(await page.locator('.footer-big').getAttribute('href'), '/about/');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(origin);
  const nameSpan = page.locator('[data-swap="name"]');
  const before = await nameSpan.evaluate(el => getComputedStyle(el).transform);
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForFunction(() => document.querySelector('[data-header]')?.getAttribute('data-scrolled') === 'true');
  assert.notEqual(await nameSpan.evaluate(el => getComputedStyle(el).transform), before, 'Brand swaps on scroll');
  {
    await page.goto(`${origin}/about/`);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    const darkAudit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    assert.deepEqual(
      darkAudit.violations.map(v => ({ id: v.id, elements: v.nodes.map(n => n.target) })),
      [],
      '/about/: dark theme accessibility at 1440px',
    );
    await page.goto(origin);
  }
  results.push({ check: 'Header and footer: nav, blend, theme toggle, footer links', pass: true });

  // Beranda (Task 8): card, tautan, toggle GRID/LIST via keyboard, mode bertahan.
  {
    await page.goto(origin);
    assert.equal(await page.locator('.work-card').count(), p.projects.filter(x => x.visible).length);
    assert.equal(await page.locator('.work-card a, a.work-card').count(), getDetailProjects(p.projects).length);
    const listBtn = page.locator('[data-view-toggle="list"]');
    await listBtn.focus();
    await page.keyboard.press('Enter');
    assert.equal(await listBtn.getAttribute('aria-pressed'), 'true');
    await page.reload();
    await page.waitForFunction(() => document.querySelector('[data-view]')?.getAttribute('data-view') === 'list');
    assert.equal(await page.locator('[data-view]').getAttribute('data-view'), 'list', 'Mode bertahan');
    await page.locator('[data-view-toggle="grid"]').click();
    // Review Focus 5: navigasi berulang tanpa bocor (konteks motion)
    const motionCtx = await browser.newContext({
      reducedMotion: 'no-preference',
      viewport: { width: 1440, height: 900 },
    });
    motionCtx.setDefaultTimeout(10000);
    const motionPage = await motionCtx.newPage();
    motionPage.on('pageerror', error => errors.push(error.message));
    await motionPage.goto(origin + '/');
    await motionPage.waitForSelector('[data-loader]', { state: 'detached', timeout: 8000 });
    await motionPage.waitForTimeout(500);
    const before = await motionPage.evaluate(() => window.ScrollTrigger?.getAll().length ?? 0);
    for (let i = 0; i < 3; i++) {
      await motionPage.locator('a[href="/about/"]').first().click();
      await motionPage.waitForURL('**/about/');
      await motionPage.locator('a[href="/"]').first().click();
      await motionPage.waitForURL(origin + '/');
      await motionPage.waitForTimeout(900);
    }
    assert.equal(await motionPage.evaluate(() => window.ScrollTrigger?.getAll().length ?? 0), before);
    await motionPage.mouse.move(700, 500);
    await motionPage.mouse.wheel(0, 2000);
    await motionPage.waitForTimeout(800);
    assert.ok(await motionPage.evaluate(() => scrollY > 0), 'Scroll tidak terkunci');
    await motionCtx.close();
    results.push({
      check: 'Home: cards, links, GRID/LIST keyboard toggle + persistence, no ScrollTrigger leak',
      pass: true,
    });
  }

  await page.goto(`${origin}/about/`);
  for (const id of ABOUT_ANCHORS) assert.equal(await page.locator(`#${id}`).count(), 1, id);
  // Credits dihapus atas permintaan pemilik (2026-12-14); pengakuan desain ada di README.
  assert.equal(await page.locator('.credits').count(), 0);
  assert.equal(await page.locator(`#contact a[href="mailto:${p.contact.email}"]`).count(), 1);
  assert.equal(await page.locator(`#contact a[href="${p.contact.linkedin}"]`).count(), 1);
  const cvExists = existsSync(`public${p.profile.cv}`);
  assert.equal(await page.locator('#contact a[download]').count(), cvExists ? 1 : 0);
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
  await page.goto(`${origin}/about/`);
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
  for (const width of [1440, 360]) {
    await page.setViewportSize({ width, height: 900 });
    const headerBottom = await page.locator('.site-header').evaluate(el => el.getBoundingClientRect().bottom);
    const titleTop = await page
      .getByRole('heading', { name: p.labels.notFound })
      .evaluate(el => el.getBoundingClientRect().top);
    assert(titleTop >= headerBottom, `404 heading overlaps header at ${width}px (${titleTop} < ${headerBottom})`);
  }
  results.push({ check: `${localResources.size} local resources and real 404 routing`, pass: true });

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const plain = await noJs.newPage();
  await plain.goto(origin);
  assert.equal(await plain.getByRole('navigation').isVisible(), true);
  assert.equal(await plain.locator('.work-card').count(), p.projects.filter(x => x.visible).length);
  assert.equal(await plain.getByRole('heading', { level: 1 }).isVisible(), true);
  await plain.goto(`${origin}/about/`);
  await plain.locator('[data-credential-evidence]').first().locator('summary').click();
  assert.equal(
    await plain
      .locator('[data-credential-evidence]')
      .first()
      .evaluate(el => el.open),
    true,
  );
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
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains('lenis')), false);
  // Halaman Playground (/journey/) sudah dihapus: tidak ada tautan ke sana dan rutenya 404.
  for (const route of ['/', '/about/']) {
    await page.goto(`${origin}${route}`);
    assert.equal(await page.locator('a[href^="/journey"]').count(), 0, `Tautan /journey/ tersisa di ${route}`);
  }
  assert.equal((await page.request.get(`${origin}/journey/`)).status(), 404);
  const animated = await browser.newContext({
    reducedMotion: 'no-preference',
    viewport: { width: 1440, height: 1000 },
  });
  animated.setDefaultTimeout(10000);
  const motionPage = await animated.newPage();
  motionPage.on('pageerror', error => errors.push(error.message));
  await motionPage.goto(origin, { waitUntil: 'networkidle' });
  await motionPage.waitForFunction(() => document.documentElement.classList.contains('lenis'));
  // Teks mask harus benar-benar sampai di posisi akhir (sejajar barisnya), bukan sekadar punya transform.
  const masksRevealed = () =>
    motionPage.waitForFunction(() => {
      const inners = [...document.querySelectorAll('.mask-inner')];
      return (
        inners.length > 0 &&
        inners.every(el => Math.abs(el.getBoundingClientRect().top - el.parentElement.getBoundingClientRect().top) < 1)
      );
    });
  await masksRevealed();
  await motionPage.screenshot({ path: 'artifacts/dark-animated-desktop.png' });
  assert.equal(await motionPage.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(255, 255, 255)');
  assert.equal(await motionPage.evaluate(() => getComputedStyle(document.body).cursor), 'auto');
  // Navigasi menandai halaman aktif.
  await motionPage.goto(`${origin}/projects/supportops-ai/`, { waitUntil: 'networkidle' });
  await masksRevealed();
  await motionPage.goto(`${origin}/about/`, { waitUntil: 'networkidle' });
  await masksRevealed();
  assert.equal(await motionPage.locator('.site-header nav a[aria-current="page"]').count(), 1);
  assert.equal(await motionPage.locator('.about-playground').getAttribute('href'), '/story/');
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
  // Playground /story/: satu layar tanpa footer, WebGL aktif bila tersedia, NEXT/→ memutar tujuh bab lalu kembali ke 01.
  await motionPage.goto(`${origin}/story/`, { waitUntil: 'networkidle' });
  const activeNumber = () => motionPage.locator('.story-chapter[data-active] .story-number').textContent();
  const storySettled = () =>
    motionPage.waitForFunction(() =>
      [...document.querySelectorAll('.story-chapter[data-active] .story-line-inner')].every(
        el => Math.abs(el.getBoundingClientRect().top - el.parentElement.getBoundingClientRect().top) < 1,
      ),
    );
  await storySettled();
  assert.equal(await activeNumber(), '(01)');
  assert.equal(await motionPage.evaluate(() => document.documentElement.scrollHeight <= innerHeight), true);
  assert.equal(await motionPage.locator('.site-footer').count(), 0, 'Tanpa footer di /story/');
  const webgl = await motionPage.evaluate(() => !!document.createElement('canvas').getContext('webgl'));
  if (webgl) await motionPage.waitForFunction(() => 'gl' in document.querySelector('[data-story]').dataset);
  for (let i = 2; i <= p.story.chapters.length; i++) {
    if (i % 2) await motionPage.keyboard.press('ArrowRight');
    else await motionPage.locator('.story-next').click();
    await motionPage.waitForFunction(
      n => document.querySelector('.story-chapter[data-active] .story-number')?.textContent === n,
      `(${String(i).padStart(2, '0')})`,
    );
    await storySettled();
    await motionPage.waitForTimeout(500);
  }
  await motionPage.locator('.story-next').click();
  await motionPage.waitForFunction(
    () => document.querySelector('.story-chapter[data-active] .story-number')?.textContent === '(01)',
  );
  assert.equal(await motionPage.locator('.story-chapter[data-active]').count(), 1);
  await animated.close();
  // Reduced motion: bab berganti seketika tanpa WebGL, dan diumumkan lewat aria-live.
  await page.goto(`${origin}/story/`, { waitUntil: 'networkidle' });
  assert.equal(await page.evaluate(() => 'gl' in document.querySelector('[data-story]').dataset), false);
  await page.locator('.story-next').click();
  assert.equal(await page.locator('.story-chapter[data-active] .story-number').textContent(), '(02)');
  assert.equal(await page.locator('.story [aria-live]').textContent(), `(02) ${p.story.chapters[1].title}`);
  const touch = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  const touchPage = await touch.newPage();
  await touchPage.goto(origin);
  await touchPage.waitForFunction(() => 'hydrated' in document.documentElement.dataset);
  // Pointer kasar: cursor (view) tidak dipasang atau tidak terlihat.
  const viewCursor = touchPage.locator('[data-view-cursor]');
  assert.equal((await viewCursor.count()) === 0 || !(await viewCursor.isVisible()), true, 'Tanpa cursor di sentuh');
  await touch.close();
  assert.deepEqual(errors, []);
  results.push({
    check:
      'Dark theme, Lenis smooth scroll, mask reveal, reduced motion, active navigation, native cursor, no /journey/ route, /story/ chapters',
    pass: true,
  });
  // Loader sekali per sesi + transisi halaman dan Back (Task 7)
  {
    const intro = await browser.newContext();
    const ip = await intro.newPage();
    await ip.goto(origin);
    assert.equal(await ip.locator('[data-loader]').isVisible(), true);
    await ip.waitForSelector('[data-loader]', { state: 'detached', timeout: 8000 });
    await ip.reload();
    await ip.waitForSelector('[data-loader]', { state: 'detached', timeout: 8000 });
    assert.equal(await ip.locator('[data-loader]').count(), 0, 'Loader hanya sekali per sesi');
    await ip.locator('a[href="/about/"]').first().click();
    await ip.waitForURL('**/about/');
    await ip.waitForFunction(
      () => getComputedStyle(document.querySelector('[data-page-transition]')).visibility === 'hidden',
    );
    await ip.goBack();
    await ip.waitForURL(origin + '/');
    assert.equal(await ip.locator('[data-page-transition]').evaluate(el => getComputedStyle(el).visibility), 'hidden');
    assert.equal(await ip.locator('h1').first().isVisible(), true);
    await intro.close();
    results.push({ check: 'loader-and-page-transition' });
  }
  // Halaman detail proyek: 3 kolom, data-sticky, tautan Next (Task 10)
  {
    const pp = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await pp.goto(`${origin}/projects/supportops-ai/`, { waitUntil: 'networkidle' });
    assert.equal(await pp.locator('.project-info h1').isVisible(), true);
    assert.equal((await pp.locator('.project-aside li').count()) >= 3, true);
    assert.equal(await pp.locator('.project-aside a[href="/projects/hr-policy-rag-assistant/"]').count(), 1);
    assert.equal(await pp.locator('.back-link').count(), 0);
    const nextName = await pp.locator('.project-aside a[href="/projects/hr-policy-rag-assistant/"]').innerText();
    assert.match(nextName, /^Next/i);
    assert.match(nextName, /\S{3,}/);
    // Mockup laptop dulu, lalu screenshot halaman penuh; diagram ProjectArt sudah dihapus.
    assert.equal(await pp.locator('.project-media .project-frame-mockup img').count(), 1, 'satu mockup');
    assert.equal(await pp.locator('.project-media img').count(), 1 + p.projects[0].gallery.length, 'mockup + galeri');
    assert.equal(await pp.locator('.project-art').count(), 0, 'tanpa diagram');
    await pp.waitForFunction(() => document.querySelector('.project-info')?.hasAttribute('data-sticky'));
    const cols = await pp.evaluate(() =>
      ['.project-info', '.project-media', '.project-aside'].map(s =>
        Math.round(document.querySelector(s).getBoundingClientRect().left),
      ),
    );
    assert.equal(new Set(cols).size, 3, `3 kolom di 1440: ${cols}`);
    const sticky = await pp.locator('.project-info').getAttribute('data-sticky');
    const info = await pp.locator('.project-info').evaluate(el => ({
      pos: getComputedStyle(el).position,
      fits: el.getBoundingClientRect().height <= innerHeight - parseFloat(getComputedStyle(el).top),
    }));
    assert.equal(sticky, String(info.fits), 'data-sticky mengikuti tinggi kolom');
    assert.equal(info.pos, info.fits ? 'sticky' : 'static');
    await pp.setViewportSize({ width: 1440, height: 300 });
    await pp.waitForFunction(() => document.querySelector('.project-info').dataset.sticky === 'false');
    await pp.setViewportSize({ width: 360, height: 800 });
    const narrow = await pp.evaluate(() => ({
      lefts: ['.project-info', '.project-media', '.project-aside'].map(s =>
        Math.round(document.querySelector(s).getBoundingClientRect().left),
      ),
      overflow: document.documentElement.scrollWidth > innerWidth,
    }));
    assert.equal(new Set(narrow.lefts).size, 1, 'satu kolom di 360');
    assert.equal(narrow.overflow, false);
    await pp.close();
    results.push({ check: 'project-detail-3-column' });
  }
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
