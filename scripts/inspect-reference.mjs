/**
 * Mengukur situs acuan (https://danu.is-a.dev/) untuk Task 1.
 * Hanya angka geometri/waktu dan screenshot ke artifacts/ (git-ignored) yang disimpan.
 * Hasil: artifacts/reference/*.png dan artifacts/reference/measurements.json
 */
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { launchOptions } from './browser.mjs';

const BASE = 'https://danu.is-a.dev';
const OUT = 'artifacts/reference';
const WIDTHS = [360, 768, 1440];
const LOADER_WAIT = 4500;

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch(launchOptions);
const result = {};
let shots = 0;
let observedTimings = {};
try {
  async function open(page, path) {
    await page.goto(BASE + path, { waitUntil: 'load', timeout: 45000 });
    await page.waitForTimeout(LOADER_WAIT);
  }
  async function shoot(page, name) {
    await page.screenshot({ path: `${OUT}/${name}-viewport.png` });
    await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
    shots += 2;
  }
  const num = v => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
  };

  /** Ukur di dalam halaman; selektor berbasis teks/peran/struktur, bukan nama class. */
  function measureHome() {
    const r = el => (el ? el.getBoundingClientRect() : null);
    const cs = el => (el ? getComputedStyle(el) : null);
    const px = v => {
      const n = parseFloat(v);
      return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
    };
    const header = document.querySelector('header');
    const h1 = document.querySelector('h1');
    const h1s = cs(h1);
    let lh = h1s ? px(h1s.lineHeight) : null;
    if (h1s && lh === null) lh = px(h1s.fontSize) * 1.2; // 'normal'
    const ls = h1s ? (h1s.letterSpacing === 'normal' ? 0 : px(h1s.letterSpacing)) : null;
    const headerInner = header?.querySelector('div') || header;
    const linkedin = [...document.querySelectorAll('footer a')].find(a => /LinkedIn/i.test(a.textContent));
    const titles = [...document.querySelectorAll('h3')];
    const first = titles[0] || null;
    const li = first?.closest('li');
    const ul = li?.parentElement;
    const ulS = cs(ul);
    const img = li?.querySelector('img');
    // bingkai gambar = pembungkus img terdekat yang memotong overflow
    let frame = img?.parentElement;
    const label = [...document.querySelectorAll('p')].find(p => /^\(\s*01\s*\)$/.test(p.textContent.trim()));
    return {
      headerHeight: r(header)?.height ?? null,
      heroName: { fontSize: px(h1s?.fontSize), lineHeight: lh, letterSpacing: ls },
      sidePadding: headerInner ? px(cs(headerInner).paddingLeft) : null,
      headerLeftX: r(headerInner)?.left ?? null,
      heroX: r(h1?.parentElement)?.left ?? null,
      ulGap: ulS ? { row: px(ulS.rowGap), col: px(ulS.columnGap) } : null,
      ulX: r(ul) ? { left: r(ul).left, width: r(ul).width } : null,
      cardRect: r(li) ? { w: r(li).width, h: r(li).height } : null,
      frameRect: r(frame) ? { w: r(frame).width, h: r(frame).height } : null,
      labelFont: label
        ? {
            fontSize: px(cs(label).fontSize),
            letterSpacing: cs(label).letterSpacing === 'normal' ? 0 : px(cs(label).letterSpacing),
          }
        : null,
      titleFont: first ? px(cs(first).fontSize) : null,
      footerLink: linkedin ? px(cs(linkedin).fontSize) : null,
      listRow: (() => {
        const t = [...document.querySelectorAll('*')].find(
          e => e.children.length === 0 && e.textContent.trim() === 'Arunika Studio',
        );
        const a = t?.closest('a');
        return a ? { height: r(a).height, fontSize: px(cs(t).fontSize) } : null;
      })(),
      cardTops: [...document.querySelectorAll('li')].slice(0, 3).map(l => r(l).top + scrollY),
    };
  }

  for (const width of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    const m = {
      headerHeight: null,
      heroName: null,
      gutter: null,
      columnGap: null,
      sidePadding: null,
      label: null,
      gridFrame: null,
      listRow: null,
      footerLink: null,
      projectPage: null,
    };

    await open(page, '/');
    await shoot(page, `${width}-home-grid`);
    const g = await page.evaluate(measureHome);
    m.headerHeight = g.headerHeight;
    m.heroName = g.heroName;
    m.sidePadding = g.sidePadding;
    m.footerLink = { fontSize: g.footerLink };
    m.label = g.labelFont;
    m.gridFrame = g.frameRect
      ? {
          width: g.frameRect.w,
          height: g.frameRect.h,
          ratio: Math.round((g.frameRect.w / g.frameRect.h) * 1000) / 1000,
        }
      : null;
    // gutter: jarak vertikal antar bingkai grid (row-gap daftar proyek); column-gap-nya 0
    m.gutter = g.ulGap ? g.ulGap.row : null;
    m._home = g;

    await page.getByRole('button', { name: 'LIST' }).click();
    await page.waitForTimeout(1500);
    await shoot(page, `${width}-home-list`);
    const l = await page.evaluate(measureHome);
    m.listRow = l.listRow;
    m._list = l;

    await open(page, '/about/');
    await shoot(page, `${width}-about`);

    await open(page, '/projects/rattan-online-store/');
    await shoot(page, `${width}-project`);
    const pr = await page.evaluate(() => {
      // tata letak = leluhur terdekat h1 yang punya anak berisi h1 dan anak lain berisi gambar
      const h1 = document.querySelector('h1');
      for (let el = h1.parentElement; el; el = el.parentElement) {
        const kids = [...el.children].filter(c => c.tagName !== 'SCRIPT' && c.getBoundingClientRect().width > 0);
        if (kids.some(c => c.contains(h1)) && kids.some(c => !c.contains(h1) && c.querySelector('img'))) {
          const s = getComputedStyle(el);
          const round = n => Math.round(n * 100) / 100;
          return {
            columns: kids.map(c => round(c.getBoundingClientRect().width)),
            lefts: kids.map(c => Math.round(c.getBoundingClientRect().left)),
            columnGap: s.columnGap,
            rowGap: s.rowGap,
            gridCols: s.gridTemplateColumns,
            display: s.display,
          };
        }
      }
      return null;
    });
    m.projectPage = pr ? { columns: pr.columns } : null;
    m.columnGap = pr ? num(pr.columnGap) : null;
    if (pr && m.columnGap === null) m.columnGap = num(pr.rowGap);
    m._project = pr;

    result[width] = m;
    await ctx.close();
  }

  // dark mode 1440
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await open(page, '/');
    await page.getByRole('button', { name: /Dark mode/i }).click();
    await page.waitForTimeout(1200);
    await shoot(page, '1440-home-dark');
    await ctx.close();
  }

  // waktu teramati: transition-duration elemen terkait + durasi loader
  observedTimings = {};
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const t0 = Date.now();
    await page.goto(BASE + '/', { waitUntil: 'commit' });
    let loaderMs = null;
    try {
      await page.getByText('Loading...').first().waitFor({ state: 'attached', timeout: 10000 });
      await page.waitForFunction(
        () => {
          const el = [...document.querySelectorAll('span')].find(s => s.textContent.trim() === 'Loading...');
          if (!el) return true;
          const p = el.parentElement;
          const r = p.getBoundingClientRect();
          return (
            getComputedStyle(p).visibility === 'hidden' ||
            getComputedStyle(p).display === 'none' ||
            +getComputedStyle(p).opacity === 0 ||
            r.height < 5 ||
            r.bottom <= 0 ||
            r.top >= innerHeight
          );
        },
        null,
        { timeout: 15000, polling: 50 },
      );
      loaderMs = Date.now() - t0;
    } catch {}
    await page.waitForTimeout(3000);
    observedTimings = await page.evaluate(() => {
      const d = el => {
        if (!el) return null;
        const s = getComputedStyle(el);
        return {
          transitionDuration: s.transitionDuration,
          transitionTimingFunction: s.transitionTimingFunction,
          transitionProperty: s.transitionProperty,
        };
      };
      const logoSwap = document.querySelector('header a span span');
      const logoSpans = [...document.querySelectorAll('header span')].filter(
        s => /Portfolio|Danu Pratama/.test(s.textContent) && !s.classList.contains('visually-hidden'),
      );
      const link = [...document.querySelectorAll('footer a')][0];
      const card = document.querySelector('h3')?.closest('li');
      const cardA = card?.querySelector('a');
      const img = card?.querySelector('img');
      return {
        logoSwap: d(logoSpans[0]),
        logoSwapOuter: d(logoSpans[0]?.parentElement),
        footerLinkHover: d(link),
        listCard: d(card),
        listCardLink: d(cardA),
        listCardImage: d(img),
        themeToggle: d([...document.querySelectorAll('button')].find(b => /Dark mode/i.test(b.textContent))),
        body: d(document.body),
      };
    });
    observedTimings.loaderMs = null; // deteksi loader tidak andal; tidak diukur
    const scan = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('body *')]
          .map(e => {
            const s = getComputedStyle(e);
            const dur = s.transitionDuration
              .split(',')
              .map(x => parseFloat(x))
              .filter(x => x > 0);
            return dur.length
              ? {
                  el: e.tagName + '.' + String(e.className).slice(0, 30) + ' ' + e.textContent.trim().slice(0, 20),
                  dur: s.transitionDuration,
                  prop: s.transitionProperty,
                  ease: s.transitionTimingFunction,
                }
              : null;
          })
          .filter(Boolean)
          .slice(0, 25),
      );
    observedTimings.nonZeroTransitions = await scan();
    await page.getByRole('button', { name: 'LIST' }).click();
    await page.waitForTimeout(1500);
    const row = page.getByText('Arunika Studio').first();
    await row.hover();
    await page.waitForTimeout(100);
    observedTimings.nonZeroTransitionsListHover = await scan();
    await page
      .getByRole('link', { name: /Portfolio/ })
      .first()
      .hover()
      .catch(() => {});
    await page.waitForTimeout(100);
    observedTimings.nonZeroTransitionsLogoHover = await scan();
    await ctx.close();
  }
} catch (err) {
  console.error('Pengukuran gagal:', err);
  process.exitCode = 1;
} finally {
  await browser.close();
}
const out = { source: BASE, measuredAt: new Date().toISOString(), screenshots: shots, observedTimings, ...result };
// Semua bidang wajib harus numerik; yang null dilaporkan dan membuat exit code 1.
const missing = [];
const walk = (v, path) => {
  if (v === null || v === undefined || (typeof v === 'number' && !Number.isFinite(v))) missing.push(path);
  else if (Array.isArray(v)) {
    if (!v.length) missing.push(path);
    v.forEach((x, i) => walk(x, `${path}[${i}]`));
  } else if (typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], `${path}.${k}`);
};
for (const w of WIDTHS) {
  if (!result[w]) {
    missing.push(String(w));
    continue;
  }
  const { _home, _list, _project, ...req } = result[w];
  walk(req, String(w));
}
if (missing.length) {
  console.error(['Bidang wajib kosong/null:', ...missing].join('\n'));
  process.exitCode = 1;
}
await writeFile(`${OUT}/measurements.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
