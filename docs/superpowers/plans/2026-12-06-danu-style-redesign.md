# Redesign gaya danu.is-a.dev — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun ulang portofolio agar tampilan dan motion-nya ~99% mirip danu.is-a.dev (monokrom, Inter, grid 2 kolom, loader tirai, Lenis, parallax, GRID/LIST, transisi halaman), dengan konten milik pemilik.

**Architecture:** Next.js 16.5 App Router, static export. Halaman tetap Server Component yang merender dari `src/data/portfolio.ts`. Semua motion ada di Client Component kecil di `src/components/motion/`. Komponen itu memakai GSAP + ScrollTrigger + Lenis dan mati total di `prefers-reduced-motion`. Logika yang bisa diuji tanpa browser (tema, mode tampilan, intro, penyimpanan aman, daftar karya) ada di `src/lib/` dengan unit test `node:test`. Perilaku browser dibuktikan lewat smoke Playwright yang sudah ada.

**Tech Stack:** Next.js 16.5.0, React 19.3.1, TypeScript 6, `gsap` (+ `ScrollTrigger`), `lenis`, `@fontsource-variable/inter`, Playwright 1.63 + axe, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-05-danu-style-redesign-design.md`

## Global Constraints

- Sebelum menulis kode Next.js, baca panduan terkait di `node_modules/next/dist/docs/` (AGENTS.md). Paling relevan: `app/api-reference/components/link.md` (`onNavigate`), `app/api-reference/functions/use-router.md`, `app/guides/static-exports.md`.
- `next.config.ts` tidak berubah: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`.
- Dependensi baru hanya `gsap` dan `lenis`, versi dipin persis (`npm i -E`). Tidak ada dependensi lain.
- **Tidak menyalin** kode, CSS, teks, atau gambar danu.is-a.dev. Yang boleh diambil dari situs acuan hanya angka geometri dan waktu yang terukur (Task 1).
- Teks pengunjung berbahasa Inggris dan berasal dari `src/data/portfolio.ts`. Komentar kode dan dokumen repo berbahasa Indonesia. Tidak ada klaim baru di luar `docs/CONTENT_SOURCES.md`.
- Warna: terang `--bg #ffffff`, `--ink #010101`; gelap kebalikannya. `--muted` = `#6b6b6b` (terang) dan `#9a9a9a` (gelap), keduanya ≥ 4.5:1. Tidak ada warna lain di halaman normal.
- Tipografi: Inter saja. Teks ≥ 12px. Nama hero 12vw, 13vw di ≤ 640px, `line-height: 0.85`.
- Breakpoint: 1024px dan 640px.
- Easing utama `cubic-bezier(0.76, 0, 0.24, 1)`. Semua animasi dan Lenis mati di `prefers-reduced-motion: reduce`.
- Tanpa JS, semua konten terlihat: tidak ada loader yang menutupi layar, tidak ada teks yang tersembunyi di mask.
- **Tidak commit.** Pemilik commit sendiri saat meminta. Langkah "Commit" diganti verifikasi saja.
- Gerbang tiap task: `npm run format`, `npm run check`, `npm test`. Untuk task yang mengubah halaman, tambahkan `npm run build`, `npm run preview` (terminal terpisah), lalu smoke yang disebut di task itu.

## Review Focus

1. **Back/Forward setelah transisi halaman.** Panel transisi tidak boleh tertinggal menutupi halaman setelah tombol Back browser atau bfcache. Diuji di Task 7.
2. **Storage diblokir (mode privat/SecurityError).** Tema, mode GRID/LIST, dan intro tetap jalan dengan default (terang, grid, intro diputar sekali) tanpa error konsol. Diuji di Task 2 (unit) dan Task 12 (resilience).
3. **JavaScript gagal dimuat.** Judul hero, nav, semua proyek, dan isi About tetap terlihat. Tidak ada loader atau mask yang menutupi. Diuji di Task 4 dan Task 12.
4. **Keyboard dan fokus di header blend-difference.** Toggle tema dan GRID/LIST adalah `<button>` dengan `aria-pressed`, dan cincin fokus terlihat di kedua tema. Diuji di Task 5 dan Task 8.
5. **Navigasi berulang tidak membocorkan ScrollTrigger/Lenis.** Setelah bolak-balik Index → About → proyek → Index tiga kali: tidak ada error, scroll tidak terkunci, dan jumlah ScrollTrigger aktif kembali ke nilai awal. Diuji di Task 8.

---

## File Structure

| File | Tanggung jawab |
| --- | --- |
| `scripts/inspect-reference.mjs` (ubah) | Ukur geometri dan waktu danu.is-a.dev, simpan screenshot acuan |
| `src/lib/storage.ts` (baru) | Baca/tulis storage tanpa melempar error |
| `src/lib/theme.ts` (baru) | Tipe tema, kunci storage, resolusi default, script inline sebelum paint |
| `src/lib/view-mode.ts` (baru) | Mode GRID/LIST dan default |
| `src/lib/intro.ts` (baru) | Kapan loader diputar, pemecah huruf, nama event |
| `src/lib/motion.ts` (baru) | Registrasi GSAP sekali, deteksi reduced motion, konstanta easing |
| `src/lib/projects.ts` (ubah) | + `getWorkItems()` untuk daftar bernomor |
| `src/data/portfolio.ts` (ubah) | Nav baru, nama hero, intro, credits, label, anchor Journey |
| `src/styles/global.css` (tulis ulang) | Token, base, header, footer, utilitas motion |
| `src/styles/home.css`, `about.css`, `project.css` (baru) | Gaya per halaman |
| `src/styles/journey.css` (ubah) | Token gelap lama di-scope ke halaman Journey |
| `src/components/Header.tsx`, `Footer.tsx` (tulis ulang) | Header blend + logo swap + tautan inline; footer tautan raksasa + Connect |
| `src/components/ThemeToggle.tsx` (baru) | Tombol dark mode |
| `src/components/motion/SmoothScroll.tsx` | Lenis + sinkron ScrollTrigger |
| `src/components/motion/MaskText.tsx` | Mask reveal baris teks |
| `src/components/motion/Loader.tsx` | Intro tirai |
| `src/components/motion/PageTransition.tsx` | Panel `clip-path` + `TransitionLink` |
| `src/components/motion/ViewCursor.tsx` | Cursor "(view)" |
| `src/components/motion/ParallaxImage.tsx` | Gambar 115% bergeser di dalam frame |
| `src/components/work/WorkIndex.tsx` | Toggle GRID/LIST + daftar proyek |
| `src/app/page.tsx` (tulis ulang), `src/app/about/page.tsx` (baru), `src/app/projects/[slug]/page.tsx` (ubah) | Halaman |
| Dihapus | `Spotlight.tsx`, `TimelineWalker.tsx`, CSS terkait |
| `scripts/smoke.mjs`, `resilience-smoke.mjs`, `journey-smoke.mjs` (ubah) | Bukti browser |
| `scripts/prepare-assets.mjs`, `src/app/sitemap.ts`, `DESIGN.md` (ubah) | Aset monokrom, `/about/` di sitemap, sistem desain baru |

---

### Task 1: Ukur situs acuan

**Files:**
- Modify: `scripts/inspect-reference.mjs`
- Output (tidak di-commit; `artifacts/` sudah ada): `artifacts/reference/*.png`, `artifacts/reference/measurements.json`

**Interfaces:**
- Produces: `artifacts/reference/measurements.json` berbentuk `{ [viewportWidth]: { headerHeight, heroName: {fontSize, lineHeight, letterSpacing}, gutter, columnGap, sidePadding, label: {fontSize, letterSpacing}, gridFrame: {width, height, ratio}, listRow: {height, fontSize}, footerLink: {fontSize}, projectPage: {columns: number[]} } }`. Semua angka dalam px. Task 4, 8, 9, dan 10 memakai angka ini sebagai nilai token.

- [ ] **Step 1:** Arahkan script ke `https://danu.is-a.dev/`. Untuk lebar 360, 768, dan 1440 (tinggi 900), ambil screenshot viewport dan full-page dari `/` (mode Grid), `/` setelah tombol LIST diklik, `/about`, dan `/projects/rattan-online-store`. Tambahkan satu screenshot `/` di dark mode pada 1440. Tunggu loader selesai (≥ 4 detik) sebelum memotret.
- [ ] **Step 2:** Ukur dengan `getBoundingClientRect` dan `getComputedStyle` sesuai bentuk JSON di atas. Cari elemen lewat teks yang tampak (mis. `getByText('Danu')` untuk nama hero dan `getByRole('link', { name: /About/ })` untuk tautan footer), bukan lewat nama class mereka.
- [ ] **Step 3:** Jalankan `node scripts/inspect-reference.mjs`. Hasil yang diharapkan: 13 PNG dan `measurements.json` dengan tiga kunci (`360`, `768`, `1440`) yang semua nilainya numerik dan tidak ada yang `null`. Kalau satu elemen tidak ditemukan, catat `null` dan tulis di laporan task. Jangan mengarang angka.

### Task 2: Pustaka logika murni + dependensi

**Files:**
- Create: `src/lib/storage.ts`, `src/lib/theme.ts`, `src/lib/view-mode.ts`, `src/lib/intro.ts`, `src/lib/motion.ts`
- Create: `src/lib/storage.test.ts`, `src/lib/theme.test.ts`, `src/lib/view-mode.test.ts`, `src/lib/intro.test.ts`
- Modify: `package.json`, `package-lock.json`

**Interfaces:**
- Produces:
  - `safeGet(store: () => Storage, key: string): string | null` dan `safeSet(store: () => Storage, key: string, value: string): void`. Keduanya menelan error apa pun.
  - `type Theme = 'light' | 'dark'`, `THEME_STORAGE_KEY = 'theme'`, `resolveTheme(stored: string | null): Theme`, `themeInitScript: string`.
  - `type ViewMode = 'grid' | 'list'`, `VIEW_STORAGE_KEY = 'work-view'`, `resolveViewMode(stored: string | null): ViewMode`.
  - `INTRO_STORAGE_KEY = 'intro-played'`, `INTRO_DONE_EVENT = 'portfolio:intro-done'`, `shouldPlayIntro(stored: string | null, reducedMotion: boolean): boolean`, `splitChars(text: string): string[]`.
  - `EASE_EXPO = 'cubic-bezier(0.76, 0, 0.24, 1)'`, `prefersReducedMotion(): boolean`, `registerGsap(): { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger }` (idempoten).

- [ ] **Step 1:** `npm i -E gsap lenis`. Lalu `npm ls gsap lenis` harus menampilkan versi persis tanpa `^`.
- [ ] **Step 2: Tulis test yang gagal.**

```ts
// storage.test.ts
test('safeGet/safeSet menelan SecurityError', () => {
  const blocked = () => { throw new DOMException('blocked', 'SecurityError'); };
  assert.equal(safeGet(blocked as never, 'k'), null);
  assert.doesNotThrow(() => safeSet(blocked as never, 'k', 'v'));
});
// theme.test.ts
test('resolveTheme default terang', () => {
  assert.equal(resolveTheme(null), 'light');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme('purple'), 'light');
});
test('themeInitScript menandai html dan aman saat storage diblokir', () => {
  const root = { dataset: {} as Record<string, string> };
  new Function('document', 'localStorage', 'matchMedia', 'addEventListener', themeInitScript)(
    { documentElement: root },
    { getItem() { throw new Error('blocked'); } },
    () => ({ matches: false }),
    () => {},
  );
  assert.equal(root.dataset.theme, 'light');
  assert.equal(root.dataset.js, '');
  assert.equal(root.dataset.motion, '');
});
// view-mode.test.ts
test('resolveViewMode default grid', () => {
  assert.equal(resolveViewMode(null), 'grid');
  assert.equal(resolveViewMode('list'), 'list');
  assert.equal(resolveViewMode('x'), 'grid');
});
// intro.test.ts
test('shouldPlayIntro sekali per sesi, tidak pernah di reduced motion', () => {
  assert.equal(shouldPlayIntro(null, false), true);
  assert.equal(shouldPlayIntro('1', false), false);
  assert.equal(shouldPlayIntro(null, true), false);
});
test('splitChars mempertahankan spasi sebagai NBSP', () => {
  assert.deepEqual(splitChars('Of Ik'), ['O', 'f', ' ', 'I', 'k']);
});
```

- [ ] **Step 3:** Jalankan `npm test`. Hasil yang diharapkan: FAIL karena modul belum ada.
- [ ] **Step 4: Implementasi.** `themeInitScript` adalah string ES5 yang:
  - membaca `localStorage['theme']` di dalam try/catch;
  - mengisi `document.documentElement.dataset.theme` (`resolveTheme`);
  - mengisi `dataset.js = ''`;
  - mengisi `dataset.motion = ''` hanya kalau `matchMedia('(prefers-reduced-motion: reduce)').matches` bernilai false;
  - mendaftarkan `addEventListener('load', …)` yang setelah 1500ms menghapus `dataset.js` dan `dataset.motion` bila `document.documentElement.dataset.hydrated` belum ada. Ini fallback saat bundle gagal, menggantikan `markJavaScript`.

  `registerGsap` memanggil `gsap.registerPlugin(ScrollTrigger)` sekali.
- [ ] **Step 5:** Jalankan `npm test && npm run check`. Hasil yang diharapkan: semua PASS dan tidak ada error tipe.

### Task 3: Data konten

**Files:**
- Modify: `src/data/portfolio.ts`, `src/lib/projects.ts`
- Test: `src/lib/projects.test.ts`, `src/lib/content.test.ts` (baru)

**Interfaces:**
- Produces:
  - `p.nav`: `[{label:'Index',href:'/'},{label:'About',href:'/about/'},{label:'Playground',href:'/journey/'}]`.
  - `p.profile.heroName: ['Ikhsan','Haidar']`.
  - `p.profile.intro: 'Informatics student and aspiring AI engineer based in Bekasi, Indonesia. Open to internships and collaboration.'`
  - `p.intro.loaderText: 'Portfolio of Mohamad Ikhsan Haidar'`.
  - `p.labels` ditambah `portfolio: 'Portfolio'`, `grid: 'Grid'`, `list: 'List'`, `darkMode: 'Dark mode'`, `lightMode: 'Light mode'`, `view: '(view)'`, `next: 'Next'`, `type: 'Type'`, `contributions: 'Contributions'`, `credits: 'Credits'`, `connect: 'Connect'`, `aboutLink: 'About'`, `indexLink: 'Index'`, `playground: 'Playground'`.
  - `p.credits: { label: string; name: string; url: string }[]` dengan urutan:
    1. `Design inspired by` / `danu.is-a.dev` / `https://danu.is-a.dev/`
    2. `Built with` / `Next.js` / `https://nextjs.org/`
    3. `Animated with` / `GSAP` / `https://gsap.com/`
    4. `Smooth scroll by` / `Lenis` / `https://lenis.darkroom.engineering/`
    5. `Typeface` / `Inter by Rasmus Andersson` / `https://rsms.me/inter/`
  - Konstanta `ABOUT_ANCHORS = ['profile','skills','experience','education','credentials','research','contact'] as const`, diekspor dari `portfolio.ts`.
  - `href` checkpoint Journey: home `/`, journey `/about/#experience`, work `/#work`, research `/about/#research`, skills `/about/#skills`, contact `/about/#contact`. Tautan riset di baris 1018 tetap.
  - `getWorkItems(projects: Project[]): WorkItem[]` di `projects.ts`, dengan `type WorkItem = { number: string; slug: string; title: string; category: string; href: string | null; cover: Asset | null }`.

- [ ] **Step 1: Test yang gagal.**

```ts
test('getWorkItems: nomor dua digit urut di antara proyek visible, href hanya bila ada detail', () => {
  const items = getWorkItems(portfolio.projects);
  assert.deepEqual(items.map(i => i.number), ['01', '02', '03', '04', '05', '06']);
  assert.equal(items[0].href, '/projects/supportops-ai/');
  assert.equal(items.find(i => i.slug === 'machine-learning-workflow')!.href, null);
});
test('setiap tautan internal data menunjuk rute atau anchor yang ada', () => {
  const routes = new Set(['/', '/about/', '/journey/', ...getDetailProjects(portfolio.projects).map(p => `/projects/${p.slug}/`)]);
  const anchors = new Set([...ABOUT_ANCHORS.map(a => `/about/#${a}`), '/#work']);
  for (const href of [...portfolio.nav.map(n => n.href), ...portfolio.journey.checkpoints.map(c => c.href)])
    assert.ok(routes.has(href) || anchors.has(href), href);
});
```

- [ ] **Step 2:** Jalankan `npm test`. Hasil yang diharapkan: FAIL.
- [ ] **Step 3:** Ubah data dan tambahkan `getWorkItems` sesuai Interfaces.
- [ ] **Step 4:** Jalankan `npm test && npm run check`. Hasil yang diharapkan: PASS. Halaman lama boleh rusak secara visual. `check` harus tetap lolos, jadi perbaiki pemakaian `p.nav` lama di `Header.tsx` seminimal mungkin. Header itu sendiri ditulis ulang di Task 5.

### Task 4: Fondasi visual, tema, dan layout

**Files:**
- Rewrite: `src/styles/global.css`
- Modify: `src/styles/journey.css` (scope token), `src/styles/components.css` (map token), `src/app/layout.tsx`
- Create: `src/components/ThemeToggle.tsx`
- Delete: `src/components/Spotlight.tsx`, `src/components/TimelineWalker.tsx` (dan pemakaiannya di `page.tsx`)
- Test: `scripts/resilience-smoke.mjs`

**Interfaces:**
- Consumes: `themeInitScript`, `THEME_STORAGE_KEY`, `safeSet` (Task 2); angka Task 1.
- Produces:
  - Token di `:root` dan `[data-theme="dark"]`: `--bg`, `--ink`, `--muted`, `--line`, `--text-xs`, `--text-sm`, `--text-base`, `--text-lg`, `--text-xl`, `--text-2xl`, `--text-hero` (12vw / 13vw), `--gutter`, `--pad`, `--header-h`, `--ease-expo`.
  - Selector `html[data-motion]` adalah satu-satunya gerbang untuk keadaan awal animasi yang tersembunyi.
  - `ThemeToggle`: `<button data-theme-toggle aria-pressed={dark}>` berlabel `darkMode`/`lightMode`. Klik menulis `THEME_STORAGE_KEY` dan mengubah `html[data-theme]`.

- [ ] **Step 1: Test yang gagal.** Di `resilience-smoke.mjs`, ganti tiga asersi menu dengan:

```js
assert(await page.locator('h1').isVisible(), 'Tanpa JS: nama hero terlihat');
for (const label of p.nav.map(n => n.label)) assert(await page.getByRole('link', { name: label, exact: true }).isVisible());
assert.equal(await page.locator('[data-loader]').count() === 0 || !(await page.locator('[data-loader]').isVisible()), true);
assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(255, 255, 255)');
```

  Untuk konteks storage diblokir: tambahkan klik `[data-theme-toggle]`, lalu pastikan `html[data-theme="dark"]` aktif tanpa error. Impor `portfolio as p`.
- [ ] **Step 2:** Jalankan `npm run build`, `npm run preview`, lalu `npm run smoke:resilience`. Hasil yang diharapkan: FAIL (latar masih `#09090b`).
- [ ] **Step 3: Implementasi.**
  - `layout.tsx`:
    - script `themeInitScript` menggantikan `markJavaScript`;
    - `viewport = { themeColor: '#ffffff', colorScheme: 'light dark' }`;
    - `Spotlight` dihapus;
    - impor `home.css`, `about.css`, dan `project.css` (boleh kosong dulu).
  - `journey.css`: semua token lama (nilai zinc/biru dari DESIGN.md lama bagian 2 dan `--text-*`) didefinisikan ulang di bawah `.journey-page` (atau root element halaman Journey) supaya game tidak berubah.
  - `global.css` hanya berisi token, reset, `body`, `.container` (pakai `--pad` dari Task 1), `::selection` (ink/bg terbalik), `:focus-visible` (outline 2px `--ink`, offset 3px), dan `.skip-link`.
- [ ] **Step 4:** Jalankan ulang build, preview, dan `npm run smoke:resilience`. Hasil yang diharapkan: PASS. `npm run smoke` belum perlu lolos sampai Task 12.

### Task 5: Header dan footer

**Files:**
- Rewrite: `src/components/Header.tsx`, `src/components/Footer.tsx`
- Modify: `src/styles/global.css` (bagian header/footer)
- Test: `scripts/smoke.mjs` (blok "Mobile menu" diganti)

**Interfaces:**
- Consumes: `p.nav`, label Task 3, `ThemeToggle`, `BrandMark`, `EASE_EXPO`.
- Produces:
  - `Header` (client): `<header class="site-header" data-header>`.
    - Kiri: `<a class="brand">` berisi BrandMark + `.brand-swap` dengan dua span (`data-swap="portfolio"` "Portfolio", `data-swap="name"` = `p.profile.brand`) di satu grid-area.
    - `data-scrolled="true"` bila `scrollY > 64`.
    - Kanan: `<nav aria-label>` berisi tautan inline + `ThemeToggle`.
    - Tautan aktif diberi `aria-current="page"` berdasarkan `usePathname()`.
    - Header memakai `position: fixed` dan `mix-blend-mode: difference` dengan warna teks `#ffffff`, supaya selalu terbalik terhadap latar.
  - `Footer` (client, `usePathname`):
    - Tautan raksasa `.footer-big`: `About ↗` ke `/about/`, atau `Index ↗` ke `/` saat di `/about/`. Underline `::after` tumbuh `width 0→100%` 0.5s.
    - Blok `.footer-connect` berjudul `Connect` berisi Email (`mailto:`), LinkedIn, GitHub, Medium, dan CV (atribut `download`).
    - Baris `© {tahun} {p.footer.copyright}`.
    - Footer tidak dirender di `/journey/`.
  - Swap teks memakai transisi CSS `transform 0.6s var(--ease-expo)`. Di reduced motion transisinya 0s.

- [ ] **Step 1: Test yang gagal (smoke.mjs).** Hapus blok menu mobile. Ganti dengan:

```js
await page.setViewportSize({ width: 360, height: 800 });
await page.goto(origin);
for (const item of p.nav) assert.equal(await page.getByRole('link', { name: item.label, exact: true }).isVisible(), true);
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
```

- [ ] **Step 2:** Jalankan build, preview, lalu `npm run smoke`. Hasil yang diharapkan: FAIL pada asersi header.
- [ ] **Step 3:** Implementasi sesuai Interfaces. Ukuran `.footer-big` = `--text-hero`. Tinggi header = `--header-h` dari Task 1.
- [ ] **Step 4:** Jalankan ulang. Blok header/footer harus PASS. Asersi lain yang masih merujuk ke beranda lama boleh gagal sampai Task 12. Catat yang gagal di laporan task.

### Task 6: Lenis dan mask reveal

**Files:**
- Create: `src/components/motion/SmoothScroll.tsx`, `src/components/motion/MaskText.tsx`
- Modify: `src/app/layout.tsx`, `src/styles/global.css`

**Interfaces:**
- Consumes: `registerGsap`, `prefersReducedMotion`, `INTRO_DONE_EVENT`.
- Produces:
  - `SmoothScroll` (client, di layout):
    - membuat satu instance Lenis (`lerp` dari Task 1, default 0.1);
    - menyambungkan `lenis.on('scroll', ScrollTrigger.update)` dan `gsap.ticker.add(t => lenis.raf(t * 1000))`;
    - `gsap.ticker.lagSmoothing(0)`;
    - mengisi `document.documentElement.dataset.hydrated = ''`;
    - tidak aktif bila reduced motion atau `pathname.startsWith('/journey')`;
    - mengekspos `window.__lenis` hanya untuk smoke, berisi `{ stop(), start() }`;
    - membersihkan diri saat unmount atau saat path berubah ke `/journey`.
  - `MaskText({ lines, as = 'h1', className, waitForIntro = false }: { lines: string[]; as?: 'h1' | 'h2' | 'p'; className?: string; waitForIntro?: boolean })`:
    - merender `<{as} class="mask-text"><span class="mask-line"><span class="mask-inner">…`;
    - di `html[data-motion]` keadaan awal `.mask-inner` adalah `transform: translateY(100%)`;
    - animasi `yPercent 100→0`, stagger 0.08, durasi 1s, `ease: 'power3.out'`. Bila `waitForIntro`, animasi dimulai setelah `INTRO_DONE_EVENT` (atau langsung bila intro tidak diputar).

- [ ] **Step 1:** Smoke motion (konteks tanpa reduced motion di `smoke.mjs`). Ganti asersi spotlight dan walker dengan:

```js
await motionPage.goto(origin, { waitUntil: 'networkidle' });
await motionPage.waitForFunction(() => document.documentElement.classList.contains('lenis'));
await motionPage.waitForFunction(() => [...document.querySelectorAll('h1 .mask-inner')].every(el => getComputedStyle(el).transform === 'none' || el.style.transform.includes('0%')));
```

  Di konteks reduced motion: `assert.equal(await page.evaluate(() => document.documentElement.classList.contains('lenis')), false)`.
- [ ] **Step 2:** Jalankan. Hasil yang diharapkan: FAIL.
- [ ] **Step 3:** Implementasi.
- [ ] **Step 4:** Jalankan. Hasil yang diharapkan: blok ini PASS.

### Task 7: Loader intro dan transisi halaman

**Files:**
- Create: `src/components/motion/Loader.tsx`, `src/components/motion/PageTransition.tsx`
- Modify: `src/app/layout.tsx`, `src/styles/global.css`
- Test: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: `shouldPlayIntro`, `splitChars`, `INTRO_STORAGE_KEY`, `INTRO_DONE_EVENT`, `safeGet/safeSet` (sessionStorage), `registerGsap`, `p.intro.loaderText`.
- Produces:
  - `Loader` (client, hanya dirender di `/`):
    - `<div class="loader" data-loader aria-hidden="true">` berisi tiga panel `data-loader-panel="top|middle|bottom"` dan teks per huruf.
    - Bila `shouldPlayIntro`, urutannya:
      1. huruf muncul (stagger 0.02);
      2. huruf hilang (stagger 0.02);
      3. panel bergerak bersamaan: middle `xPercent: 100`, top `yPercent: -100`, bottom `yPercent: 100`, `ease: 'power3.inOut'`, durasi dari Task 1 (default 1s);
      4. kirim `INTRO_DONE_EVENT`;
      5. set sessionStorage;
      6. hapus loader dari DOM.
    - Selama loader berjalan, `window.__lenis?.stop()`, lalu `start()` di akhir.
    - Bila tidak diputar, langsung kirim event dan tidak merender apa-apa.
    - Tanpa JS, loader tidak tampil: CSS hanya menampilkannya di `html[data-motion]`.
  - `PageTransition` (client, di layout): `<div class="page-transition" data-page-transition aria-hidden="true">`, `z-index: 9999`, latar `--ink`.
  - `TransitionLink(props: ComponentProps<typeof Link>)`:
    - `onNavigate(e)`: bila tidak reduced motion, panggil `e.preventDefault()`, animasikan panel `clip-path: inset(100% 0 0 0)` → `inset(0)` selama 0.6s `EASE_EXPO`, lalu `router.push(href)`.
    - Saat `usePathname()` berubah, panel dibuka `inset(0)` → `inset(0 0 100% 0)` lalu disembunyikan.
    - Event `pageshow` dan `popstate` selalu mereset panel ke tersembunyi.
    - Modifier click dan tautan luar tidak disentuh (`onNavigate` memang tidak terpanggil untuk itu).

- [ ] **Step 1: Test yang gagal.**

```js
// intro sekali per sesi
const intro = await browser.newContext(); const ip = await intro.newPage();
await ip.goto(origin); assert.equal(await ip.locator('[data-loader]').isVisible(), true);
await ip.waitForSelector('[data-loader]', { state: 'detached', timeout: 8000 });
await ip.reload(); assert.equal(await ip.locator('[data-loader]').count(), 0, 'Loader hanya sekali per sesi');
// transisi + Back (Review Focus 1)
await ip.locator('a[href="/about/"]').first().click();
await ip.waitForURL('**/about/');
await ip.waitForFunction(() => getComputedStyle(document.querySelector('[data-page-transition]')).visibility === 'hidden');
await ip.goBack(); await ip.waitForURL(origin + '/');
assert.equal(await ip.locator('[data-page-transition]').evaluate(el => getComputedStyle(el).visibility), 'hidden');
assert.equal(await ip.locator('h1').isVisible(), true);
```

  Di konteks reduced motion: `[data-loader]` count 0 dan panel tidak pernah terlihat.
- [ ] **Step 2:** Jalankan. Hasil yang diharapkan: FAIL.
- [ ] **Step 3:** Implementasi. Semua `<a href>` internal di Header, Footer, dan halaman memakai `TransitionLink`.
- [ ] **Step 4:** Jalankan. Hasil yang diharapkan: blok ini PASS.

### Task 8: Beranda (Index)

**Files:**
- Rewrite: `src/app/page.tsx`
- Create: `src/components/work/WorkIndex.tsx`, `src/components/motion/ViewCursor.tsx`, `src/components/motion/ParallaxImage.tsx`, `src/styles/home.css`
- Test: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: `getWorkItems`, `resolveViewMode`, `VIEW_STORAGE_KEY`, `safeGet/safeSet`, `MaskText`, `Loader`, `TransitionLink`, `p.profile.heroName`, `p.profile.intro`.
- Produces:
  - Struktur `page.tsx`:
    - `<section class="home-hero">` berisi `MaskText as="h1" lines={heroName} waitForIntro`. Dua kata ditempatkan di kolom kiri dan kanan grid 2 kolom.
    - `<p class="home-intro">`.
    - `<section id="work" class="work">` berisi `WorkIndex`.
  - `WorkIndex({ items }: { items: WorkItem[] })` (client):
    - tombol `data-view-toggle="grid|list"` dengan `aria-pressed`;
    - kontainer `data-view={mode}`;
    - mode awal dari storage dipasang setelah mount (SSR = grid).
  - Grid: tiap item adalah `<article class="work-card">` berisi:
    - kolom kiri sticky: `(01)`, kategori, judul;
    - kolom kanan: `ParallaxImage`, atau `.work-card-type` (frame tipografis: nomor + judul di bidang `--ink`) bila `cover === null`;
    - seluruh card dibungkus `TransitionLink` bila `href`, dengan atribut `data-cursor="view"`.
  - List: `<ul class="work-list">`. Tiap `<li>` berisi nomor, judul, kategori. Hover menumbuhkan `::before` `scaleY(0→1)`, `transform-origin: bottom`, 0.35s, teks berubah `--bg`. Baris masuk dengan MaskText-style stagger 0.05 saat mode berganti.
  - `ParallaxImage({ asset }: { asset: Asset })`: frame `overflow: hidden` dengan rasio dari Task 1. `<img>` setinggi `115%` dengan `will-change: transform`. ScrollTrigger `scrub: true` menggeser `yPercent` dari `-7.5` ke `7.5`. Di reduced motion gambar statis dan setinggi 100%.
  - `ViewCursor` (client, layout): elemen `.view-cursor[data-view-cursor]` fixed dengan `mix-blend-mode: difference`. Mengikuti pointer saat berada di atas `[data-cursor="view"]`, muncul dari `scale(0.6)`/opacity 0 ke `scale(1)`/1. Tidak dipasang bila `(pointer: coarse)` atau reduced motion.

- [ ] **Step 1: Test yang gagal.**

```js
await page.goto(origin);
assert.equal(await page.locator('.work-card').count(), p.projects.filter(x => x.visible).length);
assert.equal(await page.locator('.work-card a, a.work-card').count(), getDetailProjects(p.projects).length);
const listBtn = page.locator('[data-view-toggle="list"]');
await listBtn.focus(); await page.keyboard.press('Enter');
assert.equal(await listBtn.getAttribute('aria-pressed'), 'true');
await page.reload();
assert.equal(await page.locator('[data-view]').getAttribute('data-view'), 'list', 'Mode bertahan');
// Review Focus 5: navigasi berulang tanpa bocor (konteks motion)
const before = await motionPage.evaluate(() => window.ScrollTrigger?.getAll().length ?? 0);
for (let i = 0; i < 3; i++) {
  await motionPage.locator('a[href="/about/"]').first().click(); await motionPage.waitForURL('**/about/');
  await motionPage.locator('a[href="/"]').first().click(); await motionPage.waitForURL(origin + '/');
}
assert.equal(await motionPage.evaluate(() => window.ScrollTrigger?.getAll().length ?? 0), before);
await motionPage.mouse.wheel(0, 2000); await motionPage.waitForTimeout(800);
assert.ok(await motionPage.evaluate(() => scrollY > 0), 'Scroll tidak terkunci');
```

  `SmoothScroll` mengekspos `window.ScrollTrigger` hanya untuk keperluan ini.
- [ ] **Step 2:** Jalankan. Hasil yang diharapkan: FAIL.
- [ ] **Step 3:** Implementasi. Ukuran dan jarak dari Task 1. Di ≤ 640px grid menjadi 1 kolom dan cursor mati.
- [ ] **Step 4:** Jalankan `npm run smoke` (blok beranda, overflow 360/768/1440, axe). Hasil yang diharapkan: PASS. Bandingkan screenshot `artifacts/home-1440.png` dengan `artifacts/reference/` secara berdampingan, lalu catat selisih yang tampak di laporan task.

### Task 9: Halaman About

**Files:**
- Create: `src/app/about/page.tsx`, `src/styles/about.css`
- Modify: `src/app/sitemap.ts`, `src/lib/metadata.test.ts` (bila perlu)
- Test: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: markup About/Experience/Education/Credentials/Research/Contact lama dari `page.tsx` versi sebelum Task 8 (lihat `git show HEAD:src/app/page.tsx`, baris 180–451), `CredentialCard`, `ABOUT_ANCHORS`, `p.credits`, `MaskText`.
- Produces:
  - Halaman `/about/` dengan `metadata = buildMetadata({ path: '/about/', title: \`About — ${p.profile.name}\` })`.
  - Seksi dengan `id` persis `ABOUT_ANCHORS`, berurutan:
    1. `profile`: foto + bio + `identity`;
    2. `skills`: kategori dari `p.about.focus`;
    3. `experience`: timeline tanpa walker;
    4. `education`;
    5. `credentials`: `[data-credential-evidence]` dipertahankan;
    6. `research`;
    7. `contact`: judul, email, LinkedIn, tombol **Download CV** (`a[download]`), dan baris ketersediaan.
  - Blok `.credits` setelah `research`: daftar `p.credits` sebagai `label — <a>name ↗</a>`.
  - Tata letak memakai grid 2 kolom: label seksi kapital di kolom kiri, isi di kanan.
  - Sitemap menyertakan `/about/`.

- [ ] **Step 1: Test yang gagal.** Pindahkan asersi kontak, CV, portrait, kredensial, dan `experience-certificate` di `smoke.mjs` dari `origin` ke `${origin}/about/`. Ubah selector `.hero a[download]` menjadi `#contact a[download]`. Tambahkan:

```js
for (const id of ABOUT_ANCHORS) assert.equal(await page.locator(`#${id}`).count(), 1, id);
assert.equal(await page.locator('.credits a[href="https://danu.is-a.dev/"]').count(), 1);
```

  Tambahkan `'/about/'` ke `routes` smoke (overflow + axe di 3 lebar).
- [ ] **Step 2:** Jalankan. Hasil yang diharapkan: FAIL.
- [ ] **Step 3:** Implementasi.
- [ ] **Step 4:** Jalankan `npm run smoke`. Hasil yang diharapkan: semua blok About PASS.

### Task 10: Halaman detail proyek

**Files:**
- Modify: `src/app/projects/[slug]/page.tsx`
- Create: `src/styles/project.css`
- Test: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: `nextProject`, `ProjectArt`, `MaskText`, `TransitionLink`, label Task 3.
- Produces: `<article class="project-page">` berupa grid 3 kolom (lebar kolom dari Task 1; ≤ 1024px menjadi 2 kolom dengan kolom kanan di bawah; ≤ 640px menjadi 1 kolom).
  - `.project-info`:
    - judul (`MaskText as="h1"`);
    - `Type` = `category`;
    - Repository/Demo ↗;
    - summary;
    - overview, approach, evaluation, limitations.
    - Kolom ini `position: sticky` hanya bila tingginya ≤ viewport, diukur di client dengan atribut `data-sticky`.
  - `.project-media`: cover penuh (bila ada), lalu `ProjectArt large`.
  - `.project-aside` (sticky):
    - `Contributions` = `highlights` bernomor `(1)(2)(3)`;
    - metrik;
    - teknologi;
    - `TransitionLink` `Next ↗` ke `nextProject`.
  - Class lama `.back-link` dihapus. Nav header sudah menggantikannya.

- [ ] **Step 1: Test yang gagal.**

```js
await page.goto(`${origin}/projects/supportops-ai/`);
assert.equal(await page.locator('.project-info h1').isVisible(), true);
assert.equal(await page.locator('.project-aside li').count() >= 3, true);
assert.equal(await page.locator('.project-aside a[href="/projects/hr-policy-rag-assistant/"]').count(), 1);
```

- [ ] **Step 2:** Jalankan. Hasil yang diharapkan: FAIL.
- [ ] **Step 3:** Implementasi.
- [ ] **Step 4:** Jalankan `npm run smoke`. Hasil yang diharapkan: PASS untuk semua rute proyek di 3 lebar.

### Task 11: Playground (Journey)

**Files:**
- Modify: `src/app/journey/page.tsx` (bila perlu menambah class root `.journey-page`), `src/components/journey/*` (hanya tautan), `scripts/journey-smoke.mjs`

**Interfaces:**
- Consumes: token terscope di Task 4, `href` checkpoint Task 3.
- Produces: Journey tampil identik dengan sebelum redesign (palet gelap game), memakai header baru, tanpa footer, tanpa Lenis atau transisi.

- [ ] **Step 1:** Di `journey-smoke.mjs`:
  - hapus klik `[data-menu-toggle]` (baris 146);
  - ganti target fokus `storage-unavailable` (baris 217) dengan `page.getByRole('link', { name: 'Index', exact: true })`;
  - tambahkan asersi bahwa tiap tautan panel checkpoint menghasilkan HTTP 200 dan anchor-nya ada (`#id` ditemukan di halaman tujuan).
- [ ] **Step 2:** Jalankan `npm run smoke:journey`. Hasil yang diharapkan: FAIL bila ada anchor lama.
- [ ] **Step 3:** Perbaiki tautan dan scope token.
- [ ] **Step 4:** Jalankan `npm run smoke:journey`. Hasil yang diharapkan: PASS. Bandingkan `artifacts/journey-normal-1440.png` dengan versi sebelum redesign: dunia game tidak berubah.

### Task 12: Aset, dokumen, dan verifikasi akhir

**Files:**
- Modify: `scripts/prepare-assets.mjs`, `scripts/resilience-smoke.mjs`, `DESIGN.md`, `CONTENT_GUIDE.md` (bila merujuk ke seksi beranda lama)

**Interfaces:**
- Consumes: semua task sebelumnya.

- [ ] **Step 1:** `prepare-assets.mjs`:
  - gambar sosial berlatar `#ffffff` dengan teks `#010101`;
  - nama `Ikhsan Haidar` besar memakai proporsi hero;
  - logo MiH di sudut;
  - favicon berlatar `#010101` dengan monogram `#ffffff` (`accent` = `ink`).
  - Jalankan `npm run assets`, lalu buka `public/images/social-preview.png` untuk memastikan tidak ada warna biru.
- [ ] **Step 2:** Lengkapi `resilience-smoke.mjs`. Tanpa JS, `/about/` dan satu halaman proyek juga harus menampilkan `h1` dan nav. Saat storage diblokir, toggle LIST, toggle tema, dan intro tidak menghasilkan error. Intro boleh diputar setiap kali dibuka karena sessionStorage tidak bisa ditulis.
- [ ] **Step 3:** Tulis ulang `DESIGN.md` dengan format 9 bagian yang sama, untuk sistem baru:
  - token dan angka hasil Task 1;
  - daftar motion beserta durasi dan easing-nya;
  - aturan kontras;
  - aturan "tidak menyalin";
  - `data-*` yang dipakai smoke.
- [ ] **Step 4: Verifikasi penuh.** Jalankan `npm run format && npm run check && npm test && npm run build`, lalu `npm run preview` dan `npm run smoke && npm run smoke:journey && npm run smoke:resilience`. Hasil yang diharapkan: semua PASS, 0 pelanggaran axe di 360/768/1440 untuk `/`, `/about/`, `/journey/`, semua proyek, dan `/404.html`. Ulangi axe pada `/` dan `/about/` di dark mode (tambahkan ke smoke).
- [ ] **Step 5:** Buat lembar perbandingan berdampingan: screenshot kita dan screenshot acuan per halaman dan lebar, disimpan di `artifacts/compare/`. Laporkan selisih yang masih tampak ke pemilik. Belum commit.
