# Astro → Next.js Portfolio Migration Implementation Plan

> **For agentic workers:** This plan runs in **tutor mode**, not build mode. The owner writes the code; the assistant explains, reviews and unblocks. Do not write a task's implementation for the owner unless a step is marked *(assistant writes)*. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the portfolio as a statically exported Next.js (App Router) site that is visually and behaviourally identical to the Astro site, written by the owner as a Next.js learning project.

**Architecture:** A self-contained `next-app/` folder mirrors the root layout (`src/`, `public/`, `scripts/`) so it can be moved to the repo root at cutover. Pages are Server Components that render from `portfolio.ts`; only the mobile menu, background canvas, and Journey mode are Client Components. Parity is proven by the existing Playwright smoke tests plus a build-comparison script.

**Tech Stack:** Next.js (latest stable at start, exact pin), React, TypeScript, `@fontsource` fonts, sharp (existing asset pipeline), Playwright + axe (existing tests), `serve` (static preview), Node 24.21.x, npm ≥ 11.

**Spec:** `docs/superpowers/specs/2026-12-05-nextjs-migration-design.md`

## Global Constraints

- Node `>=24.21.0 <25`, npm `>=11` (`engines`, `.nvmrc`, `.node-version`). The sandbox has Node 22; the final verification (Task 9) must print `v24.21.x` from `node -v`.
- `next.config.ts`: `output: 'export'`, `trailingSlash: true`. Public URLs stay `/`, `/projects/<slug>/`, `/404.html`.
- `next/image` optimization is not used (`images: { unoptimized: true }` or plain `<img>`). WebP previews come from the existing sharp pipeline.
- Fonts local only (`@fontsource/dm-sans`, `@fontsource/instrument-serif`); zero external requests (asserted by `smoke.mjs`).
- Next.js, React and every new dependency pinned exactly in `package-lock.json`.
- No binary duplication in git: certificates, PDFs, logos and project images stay in root `public/` only; `next-app/public/` is generated and git-ignored.
- `SITE_URL` behaviour unchanged: unset → `noindex, nofollow`, no canonical, no sitemap, `robots.txt` = `User-agent: *\nDisallow: /\n`; set → validated by `resolveSiteUrl`, canonical, OG URL, `sitemap.xml`, `Allow: /`.
- Keep every **CSS class name and `data-*` attribute** from the Astro markup. The smoke tests and `global.css`/`journey.css` select on them.
- Visible text stays English; code comments and repo docs stay Indonesian where they already are.
- Hosting: Cloudflare Pages, static, no adapter. `SITE_URL` only in the Production environment.
- Content edits to `portfolio.ts` are frozen until Task 9 (or applied to both copies).

## Review Focus

Behaviours the spec implies but no happy-path test covers, most likely first. Each has a test in the owning task.

1. **JavaScript off or failing:** the whole normal portfolio must be visible and usable (nav open, no intro dialog covering content). → Task 6/7
2. **`sessionStorage` throws or is unavailable** (private mode): fall back to normal mode, no crash, no uncaught error. → Task 6
3. **Entries that must not produce routes:** `visible: false` or `detailPage: false` (the MLOps entry) gets no page, no sitemap URL, and is skipped by the "next project" link. → Task 4/5
4. **Placeholder or malformed `SITE_URL`** (`https://example.com`, `http://localhost:4321`, `https://invalid`, `https://127.0.0.1`, a URL with a path): the build fails with the existing error text, never silently emits a sitemap. → Task 1/5
5. **Missing local asset** (portrait or CV not in `public/`): no broken `<img>`, no dead download button; `publicAsset` returns `null`. → Task 3

---

## File structure (target, inside `next-app/`)

```
next-app/
  package.json  next.config.ts  tsconfig.json  .gitignore
  scripts/            sync-public.mjs  compare-builds.mjs  smoke.mjs  journey-smoke.mjs  (copied, edited in Task 8)
  src/
    app/              layout.tsx  page.tsx  not-found.tsx  sitemap.ts  robots.ts  projects/[slug]/page.tsx
    components/       Icon Arrow SectionHeading TechIcon OrganizationLogo ProjectArt CredentialCard Footer Header JsonLd InteractiveBackground .tsx
    components/journey/  AdventurePortfolio InteractiveIntro JourneyCheckpoint JourneyPanelContent ExplorationControls NormalPortfolioToggle PixelCharacter JourneyController .tsx
    data/portfolio.ts              (copy of root file, unchanged)
    lib/              site-url.mjs  site.ts  assets.ts  structured-data.ts
    scripts/          journey.ts   (ported in Task 7)
    styles/           global.css  journey.css  (copied unchanged)
```

---

### Task 1: Scaffold and tooling

**Files:**
- Create: `next-app/package.json`, `next.config.ts`, `tsconfig.json`, `.gitignore`, `scripts/sync-public.mjs`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/lib/site.ts`, `src/lib/site-url.test.mjs`
- Copy unchanged: `src/data/portfolio.ts`, `src/lib/site-url.mjs`, `src/lib/assets.ts`, `src/styles/*.css`

**Interfaces:**
- Produces: `portfolio` (from `data/portfolio.ts`), `resolveSiteUrl(value?: string): string | undefined`, `publicAsset(path: string | null | undefined): string | null`, `siteUrl: string | undefined` exported from `src/lib/site.ts` (`resolveSiteUrl(process.env.SITE_URL)`).

- [ ] **Step 1: Write the failing test** in `src/lib/site-url.test.mjs` (`node:test`): `resolveSiteUrl('')` and `resolveSiteUrl(undefined)` → `undefined`; `'https://portfolio-check.pages.dev'` → same string; each of `'http://localhost:4321'`, `'https://example.com'`, `'https://invalid'`, `'https://127.0.0.1'`, `'https://portfolio-check.pages.dev/path'` throws with message starting `SITE_URL harus origin HTTPS`.
- [ ] **Step 2:** Run `node --test src/lib/site-url.test.mjs` from `next-app/` → FAIL (file not copied yet).
- [ ] **Step 3:** Create `next-app/`, `npm init`, install Next.js, React, React DOM, TypeScript, `@types/*`, `@fontsource/dm-sans`, `@fontsource/instrument-serif` with exact pins (`npm install -E`). Copy the files listed above. Write `next.config.ts` with the Global Constraints settings.
- [ ] **Step 4:** Run the test again → PASS.
- [ ] **Step 5:** Write `scripts/sync-public.mjs`: copies `../public` into `./public` (replace), run as `predev` and `prebuild`. Git-ignore `public/`, `out/`, `.next/`, `node_modules/`.
- [ ] **Step 6:** `layout.tsx` imports the two CSS files and the five `@fontsource` weights used by `Base.astro`, renders `<html lang={portfolio.meta.language}><body>{children}</body></html>`. `page.tsx` renders `<h1>{portfolio.profile.name}</h1>`.
- [ ] **Step 7: Check** — `npm run build` succeeds and `grep -c "Mohamad Ikhsan Haidar" out/index.html` ≥ 1. `ls out/` shows `index.html`, `404.html` absent is acceptable until Task 4.
- [ ] **Step 8: Commit** — `git commit -m "feat(next): scaffold next-app with static export"`.

**Explain-back:** What does `output: 'export'` change about what `next build` produces, and which Next.js features stop working because of it?

---

### Task 2: Static shell components

**Files:**
- Create: `src/components/{Icon,Arrow,SectionHeading,TechIcon,OrganizationLogo,Footer,Header}.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces (all Server Components unless noted):
  `Icon({ name: string; size?: number; className?: string })`, `Arrow({ diagonal?: boolean })`, `SectionHeading({ section: { number: string; label: string; title?: string; description?: string } })`, `TechIcon({ name: string })`, `OrganizationLogo({ name: string })`, `Footer()`, `Header()` (markup only in this task).
- Consumes: `portfolio`, `organizationLogos`, `publicAsset`.

- [ ] **Step 1:** Port each component from its `.astro` file. Same SVG paths, same class names, same `data-*` attributes. `class` → `className`; `class:list` → a template string.
- [ ] **Step 2:** `Header` renders `aria-expanded="true"` on `[data-menu-toggle]` exactly as the Astro server HTML does (no-JS shows the nav); behaviour comes in Task 6. Keep `id="top"`, `id="main-nav"`.
- [ ] **Step 3:** `layout.tsx` renders `<a class="skip-link" href="#main">`, `<Header />`, `<main id="main" tabIndex={-1}>`, `<Footer />`.
- [ ] **Step 4: Check** — build, then in `out/index.html`: `.site-header`, `#main-nav`, `#main`, `.skip-link` present, and exactly one `<h1>`.
- [ ] **Step 5: Commit.**

**Explain-back:** Why is `Header` still a Server Component here, and what will force it to change in Task 6?

---

### Task 3: Home page from data, plus the parity script

**Files:**
- Create: `src/components/{ProjectArt,CredentialCard}.tsx`, `scripts/compare-builds.mjs` *(assistant writes)*
- Modify: `src/app/page.tsx`

**Interfaces:**
- Produces: `ProjectArt({ project: Project; large?: boolean })`, `CredentialCard({ credential: Credential; index: number })`; `node scripts/compare-builds.mjs <astroDistDir> <nextOutDir>` prints one line per differing route and exits 1 if any differ. It compares, per HTML file: `<title>`, text of every `h1–h3`, count of `<a>`, count of `<img>`, and the set of `id` attributes.
- Consumes: Task 2 components, `publicAsset`.

- [ ] **Step 1 *(assistant writes)*:** write `compare-builds.mjs` and a fixture test showing it exits 1 when one `<h2>` differs and 0 for identical directories.
- [ ] **Step 2:** Port the sections of `src/pages/index.astro` (hero, work, about, journey, education, research, contact) into `page.tsx`, splitting repeated blocks into small local components only when a block repeats. Keep every `id`, class and `aria-*`.
- [ ] **Step 3 (review-focus 5):** write a node test that imports `publicAsset` and asserts it returns `null` for `/images/does-not-exist.webp`, `//evil.example/x`, `../outside`, `null`; and returns the path for `/favicon.svg`. Hero portrait and CV button render only when `publicAsset` is non-null; otherwise the `.portrait-fallback` monogram shows and no `a[download]` exists.
- [ ] **Step 4: Check** — `npm run build`; from repo root run `npm run build` (Astro) once, then `node next-app/scripts/compare-builds.mjs dist next-app/out`. Home-page differences are zero for `/`.
- [ ] **Step 5: Commit.**

**Explain-back:** `publicAsset` reads the filesystem. Why is that fine in this file and what would break if it were imported into a `'use client'` component?

---

### Task 4: Project detail pages and 404

**Files:**
- Create: `src/app/projects/[slug]/page.tsx`, `src/app/not-found.tsx`

**Interfaces:**
- Produces: `generateStaticParams(): { slug: string }[]` — visible projects with `detailPage` only. Default export reads `params` the way the pinned Next.js version documents (async in current versions) and calls `notFound()` for an unknown slug.

- [ ] **Step 1 (review-focus 3):** write a node test for a pure helper `getDetailProjects(projects: Project[]): Project[]` in `src/lib/projects.ts` asserting that `machine-learning-workflow` (`detailPage: false`) and any `visible: false` entry are excluded, and that `nextProject(slug)` wraps from the last page to the first and never returns an excluded entry.
- [ ] **Step 2:** run it → FAIL; implement `getDetailProjects` and `nextProject(slug: string): Project`; run → PASS.
- [ ] **Step 3:** Port `[slug].astro` markup (back link, header, cover caption, sidebar tags, narrative sections, next-project link). Port `404.astro` into `not-found.tsx` with the same copy.
- [ ] **Step 4: Check** — `out/projects/` contains exactly `supportops-ai`, `hr-policy-rag-assistant`, `agriscan-ai`, `pestguard`, `museum-catur`; `out/404.html` exists; `compare-builds.mjs` reports no differences for those five routes.
- [ ] **Step 5: Commit.**

**Explain-back:** Where in the build does `generateStaticParams` run, and what happens to a slug that is not in its list?

---

### Task 5: Metadata, sitemap, robots, JSON-LD

**Files:**
- Create: `src/lib/structured-data.ts`, `src/lib/structured-data.test.ts`, `src/components/JsonLd.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`
- Modify: `src/app/layout.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/not-found.tsx`

**Interfaces:**
- Produces: `buildStructuredData(site?: string): { '@context': string; '@graph': object[] }` — same graph as `Base.astro` (`Person` always; `WebSite` plus `url`/`@id`/`image` only when `site` is set). `JsonLd({ data: object })` renders `<script type="application/ld+json">` with `<` escaped as `<`. `sitemap()` and `robots()` export `dynamic = 'force-static'`.
- Consumes: `siteUrl` from `src/lib/site.ts`, `getDetailProjects`.

- [ ] **Step 1:** write `structured-data.test.ts`: without `site` the graph has one node (`Person`) and no `url`; with `site = 'https://portfolio-check.pages.dev'` it has two nodes and `Person['@id'] === 'https://portfolio-check.pages.dev/#person'`.
- [ ] **Step 2:** run → FAIL; implement; run → PASS.
- [ ] **Step 3:** `generateMetadata`/`metadata` in layout and project page reproduce the `Base.astro` head: title, description, `robots` (`index, follow` only when `siteUrl` is set and the page is not noindex; otherwise `noindex, nofollow`), canonical, `og:*` and `twitter:*` only when `siteUrl` is set, icon `/favicon.svg`, `theme-color #090d0b`, `color-scheme dark`. 404 is always noindex.
- [ ] **Step 4:** `sitemap.ts` lists `/` plus `getDetailProjects` routes with trailing slashes; `robots.ts` returns `Allow: /` with a `Sitemap:` line when `siteUrl` is set, else `Disallow: /`. Delete nothing from Astro yet.
- [ ] **Step 5 (review-focus 4):** write a shell check `scripts/check-site-url.sh`: for each bad value in Review Focus 4, `SITE_URL=<value> npm run build` exits non-zero with the message `SITE_URL harus origin HTTPS…`.
- [ ] **Step 6: Check** — unset `SITE_URL`: `out/robots.txt` equals `User-agent: *\nDisallow: /\n`, no `out/sitemap.xml`, home has `noindex, nofollow` and no canonical. With `SITE_URL=https://portfolio-check.pages.dev`: `out/sitemap.xml` has exactly 6 `<loc>`, canonical and `og:image` present, robots `index, follow`.
- [ ] **Step 7: Commit.**

**Explain-back:** Why do `sitemap.ts` and `robots.ts` need `force-static` under `output: 'export'`, and where is `SITE_URL` read — build time or request time?

---

### Task 6: Mode script, mobile menu, background (first Client Components)

**Files:**
- Create: `src/components/InteractiveBackground.tsx`
- Modify: `src/components/Header.tsx`, `src/app/layout.tsx`

**Interfaces:**
- Produces: `Header` becomes a Client Component (`'use client'`). Behaviour contract (from `smoke.mjs`): initial server HTML has `aria-expanded="true"`; after hydration it is `"false"`; Enter/click toggles; Escape closes and returns focus to the toggle; clicking a nav link closes; clicking outside or tabbing out closes; crossing 769 px closes; the toggle label swaps between `labels.menu` and `labels.closeMenu`. The header gets class `enhanced` and `data-open` exactly as the Astro script sets them.
- `InteractiveBackground()` (client) keeps `data-background-scene`, `data-background-canvas`, `data-background-toggle`, `data-background-label`, and `data-state` values (`static`, `paused`, running). It listens for `portfolio-mode-change` and reads `document.documentElement.dataset.portfolioMode`.
- `layout.tsx` emits the pre-paint inline script from `Base.astro` in `<head>` and sets `suppressHydrationWarning` on `<html>`.

- [ ] **Step 1:** Port the `<script>` of `Header.astro` into `useState`/`useEffect`; the `enhanced` flag is set in an effect, never during render, so the no-JS state stays open.
- [ ] **Step 2:** Port the canvas script (`InteractiveBackground.astro:31-172`) into one `useEffect` with a cleanup that cancels the frame and removes every listener (`matchMedia` change, pointer, resize, visibility, `portfolio-mode-change`).
- [ ] **Step 3 (review-focus 2):** the inline mode script keeps its `try/catch` around `sessionStorage`. Add a Playwright check in `journey-smoke.mjs` (Task 8) that stubs `Storage.prototype.getItem` to throw and asserts `data-portfolio-mode="normal"` and no page error.
- [ ] **Step 4 (review-focus 1):** add a Playwright check (`javaScriptEnabled: false` context) that loads `/` and asserts the hero `h1` is visible, `#main-nav` is visible, and no `dialog[open]` exists.
- [ ] **Step 5: Check** — with the static server from Task 8 running, the "Mobile menu" block of `smoke.mjs` passes; browser console has no hydration warning (`dev` and `build`).
- [ ] **Step 6: Commit.**

**Explain-back:** What exactly would React warn about without `suppressHydrationWarning`, and why is the script inline in `<head>` rather than in an effect?

---

### Task 7: Journey mode

**Files:**
- Create: `src/components/journey/{AdventurePortfolio,InteractiveIntro,JourneyCheckpoint,JourneyPanelContent,ExplorationControls,NormalPortfolioToggle,PixelCharacter}.tsx`, `src/components/journey/JourneyController.tsx`, `src/scripts/journey.ts`
- Modify: `src/app/page.tsx` (render `<AdventurePortfolio />` first)

**Interfaces:**
- Produces: `initializeJourney(): () => void` — same behaviour as today, but every `addEventListener` uses one `AbortController` signal, and the returned disposer also disconnects the `ResizeObserver`, cancels the animation frame and closes open dialogs. `JourneyController(): null` (client) calls it in `useEffect` and returns the disposer.
- Server components accept the props already in the `.astro` files: `JourneyCheckpoint({ checkpoint, index: number })`, `JourneyPanelContent({ id: string })`, `NormalPortfolioToggle({ skip?: boolean })`, `PixelCharacter({ large?: boolean })`.

- [ ] **Step 1:** Port the six markup components as Server Components with identical class names and `data-*` attributes (`data-journey-intro`, `data-adventure`, `data-journey-panel`, `data-journey-map`, `data-checkpoint`, `data-quick-checkpoint`, `data-enter-checkpoint`, …).
- [ ] **Step 2:** Move `src/scripts/journey.ts` over and add the disposer. React Strict Mode runs effects twice in dev, so a second `initializeJourney()` must not leave duplicate listeners from the first.
- [ ] **Step 3:** Known hazard: `start()` moves `[data-background-toggle]` into `[data-journey-motion-slot]` with `append`, which moves a React-owned node. Keep the move for parity, confirm no `removeChild`/`insertBefore` errors in dev or prod, and note it as the reason the optional rewrite (Plan end) exists.
- [ ] **Step 4: Check** — `node scripts/journey-smoke.mjs` passes against the static server at 360 px and 1440 px, including intro, normal-mode choice persisted across reload, walking, panel open/close, focus trap, Escape, reduced motion.
- [ ] **Step 5: Commit.**

**Explain-back:** Why is `JourneyController` rendered separately from the server-rendered markup instead of making `AdventurePortfolio` a Client Component?

---

### Task 8: Tests and parity

**Files:**
- Copy then modify: `next-app/scripts/smoke.mjs`, `next-app/scripts/journey-smoke.mjs`
- Modify: `next-app/package.json` (scripts `preview`, `smoke`, `smoke:journey`)

**Interfaces:**
- `preview` = `serve out -l 4321` (`serve` pinned as a devDependency). `SMOKE_URL` default stays `http://127.0.0.1:4321`. Both scripts take the browser from `BROWSER_CHANNEL` (default `chrome`) or `CHROMIUM_PATH` (`executablePath`), because the sandbox has Playwright's Chromium at `/opt/pw-browsers/chromium`, not Chrome.

- [ ] **Step 1:** Replace `dist/sitemap.xml` with `out/sitemap.xml` in `smoke.mjs`; make `journey-smoke.mjs` honour `BROWSER_CHANNEL`/`CHROMIUM_PATH`. These are the only intended edits.
- [ ] **Step 2:** `npm run build && npm run preview &` then `npm run smoke` and `npm run smoke:journey` → both end with their PASS lines. Fix the Next.js code, not the assertions, for every failure.
- [ ] **Step 3:** Run `compare-builds.mjs dist out` for all 7 routes → no differences. Review remaining diffs by hand; each must be explained or fixed.
- [ ] **Step 4:** Repeat Step 2 with `SITE_URL=https://portfolio-check.pages.dev` (canonical branch of `smoke.mjs`).
- [ ] **Step 5: Commit.**

**Explain-back:** Which assertions in `smoke.mjs` protect which Next.js-specific risk (hydration, trailing slashes, exported files)?

---

### Task 9: Cutover and deploy

**Files:**
- Delete: `astro.config.mjs`, `src/pages/`, `src/layouts/`, every `*.astro`, `src/scripts/` (root copy), `scripts/finalize-build.mjs`, `.astro/`, `dist/` mentions
- Move: `next-app/*` → repo root (`git mv`), replacing root `package.json`, `package-lock.json`, `src/`, `scripts/smoke*.mjs`
- Modify: `.gitignore`, `README.md`, `CONTENT_GUIDE.md`, `DESIGN_NOTES.md`, `VERIFICATION.md`

**Interfaces:**
- Root `package.json` scripts: `dev` (`next dev -H 127.0.0.1`), `build` (`node scripts/prepare-assets.mjs && next build`), `preview`, `check` (`tsc --noEmit`), `smoke`, `smoke:journey`, `assets`. `sync-public.mjs` is removed because `public/` is now real.
- `.gitignore` drops `.astro/`, `dist/`; adds `.next/`, `out/`.

- [ ] **Step 1:** Do the move and deletes in one commit so history shows a clean swap. `prepare-assets.mjs` and its helpers keep working unchanged at the root.
- [ ] **Step 2:** Update README (structure table, commands, Cloudflare settings: build command `npm run build`, output directory `out`, `NODE_VERSION=24.21.0`, `SITE_URL` Production only) and the content-editing notes in `CONTENT_GUIDE.md` (route and component paths, `out/` instead of `dist/`).
- [ ] **Step 3: Check** — under Node 24.21.x (`node -v`): fresh clone, `npm ci`, `npm run check`, `npm run build`, `npm run preview &`, `npm run smoke`, `npm run smoke:journey` all pass.
- [ ] **Step 4:** Push the branch; create a Cloudflare Pages preview with `SITE_URL` empty; open it and confirm `/`, a project page, `/404.html` (`noindex`), and `robots.txt` (`Disallow: /`).
- [ ] **Step 5:** Production: set `SITE_URL` in the Production environment, redeploy; confirm sitemap, canonical and `robots.txt` (`Allow: /`).
- [ ] **Step 6: Commit** — `git commit -m "chore: replace Astro with Next.js"`.

**Explain-back:** What is different between Cloudflare's Preview and Production builds for this site, and why must `SITE_URL` stay empty in Preview?

---

## Later (not part of this plan)

Idiomatic React rewrite of Journey (state instead of DOM queries, no node-moving): a separate brainstorm and plan once the migration is live.

## Self-review notes

- Spec coverage: structure, content copy, rendering split, routes, metadata/SEO, mode flash, Journey, build, tests, deploy and all ten lessons map to Tasks 1–9; spec lesson 10 is under "Later".
- Names used across tasks: `portfolio`, `publicAsset`, `resolveSiteUrl`, `siteUrl`, `getDetailProjects`, `nextProject`, `buildStructuredData`, `initializeJourney`, `JourneyController`. Each is defined in the task that produces it before a later task consumes it.
- Every task ends with a check the owner can run and one question the owner answers in their own words.
