# Portfolio migration: Astro → Next.js (design)

Status: draft for approval · Date: 2026-12-05

## Intent and why

The owner (Mohamad Ikhsan Haidar) wants to **learn Next.js** by rebuilding his own portfolio with it. The portfolio is the vehicle; learning is the product. A migration that gets finished but that he did not write himself is a failure, even if the site works.

Working mode (chosen by the owner): **he writes most of the code**. The assistant explains, reviews, and unblocks. The plan is therefore a sequence of small lessons, each with one concept and a checkable result, not a single build task.

## Current state (verified in the repo)

- Astro 7.3.2, static output, `trailingSlash: 'always'`, directory format. 7 pages: `/`, `/404.html`, five `/projects/<slug>/`.
- One content model: `src/data/portfolio.ts` (333 lines) with build-time validation (`validatePortfolio`). Everything on the site reads from it.
- 20 Astro components (about 450 lines) plus `Base.astro` layout, `global.css` (629 lines), `journey.css` (170 lines).
- AI Engineer Journey mode: `src/scripts/journey.ts` (153 lines) manipulates server-rendered HTML. An inline `<head>` script sets `data-portfolio-mode` from `sessionStorage` before first paint. The site must still work with JavaScript disabled or failing.
- Canvas particle background in `InteractiveBackground.astro` (reduced-motion aware, pause button).
- Build pipeline: `scripts/prepare-assets.mjs` (sharp → WebP, copies certificates/CV/logos from git-ignored `inputs/` and `certificate/`), then `astro build`, then `scripts/finalize-build.mjs` (writes `sitemap.xml` and `robots.txt` from `SITE_URL`).
- `SITE_URL` logic (`src/lib/site-url.mjs`): without it, no canonical, no sitemap, `robots.txt` is `Disallow: /`.
- Tests: `scripts/smoke.mjs` (239 lines; 3 viewports, all routes, axe accessibility, external-request check) and `scripts/journey-smoke.mjs` (155 lines). Both run against `SMOKE_URL` (default `http://127.0.0.1:4321`); `smoke.mjs` also reads `dist/sitemap.xml` from disk.
- Hosting: Cloudflare Pages, static, Node 24.21 pinned (`.node-version`, `.nvmrc`, `engines`).

## Goals

1. Same site, rebuilt in Next.js (App Router), **visually and behaviourally equivalent** to the Astro version.
2. The owner writes the code and can explain each piece afterwards.
3. Output stays fully static and deploys to Cloudflare Pages with no adapter and no server runtime.
4. Existing smoke and journey tests pass against the Next.js build with only mechanical edits (port/path/output directory).
5. Content stays editable in one file (`portfolio.ts`) with the same validation.

## Non-goals

- No new features, no redesign, no new content during the migration.
- No server features (SSR, ISR, route handlers, middleware, `next/image` optimization service).
- No Tailwind/CSS-in-JS rewrite. The existing CSS is kept.
- No rewrite of the Journey logic into idiomatic React as part of the parity milestone (optional later lesson).

## Anti-goals (would make this a failure even if it technically works)

- The assistant writes most of the code and the owner only reads it.
- The site regresses: lost accessibility, flash of wrong mode, broken no-JS behaviour, noindex/indexing logic changed by accident.
- Production deploy breaks or changes hosting.

## Constraints

- Node 24.21.x, npm ≥ 11 (sandbox has Node 22; final verification must use the pinned version).
- Static export only: `output: 'export'`, `trailingSlash: true`, so URLs stay `/projects/<slug>/`. Existing public URLs must not change.
- `next/image` optimization is unavailable in static export; sharp-generated WebP stays the image strategy (`<img>` or `images.unoptimized`).
- Git-ignored inputs (`inputs/`, `certificate/`) must keep working. Certificate/CV binaries must not be duplicated in git history.
- Fonts stay local (no Google Fonts CDN, no external requests; the smoke test asserts this).
- Next.js version: latest stable at implementation start, pinned exactly in `package-lock.json`.

## Approaches considered

- **A. Full port to App Router, static export** *(chosen)*. Teaches Server vs Client Components, file-based routing, `generateStaticParams`, Metadata API, metadata routes, static export. Keeps hosting and tests.
- **B. Server runtime (Vercel or Cloudflare via OpenNext).** More to learn (image optimization, ISR, route handlers) but changes hosting and adds moving parts the site does not need. Revisit only if a feature (contact form, counter) needs a server.
- **C. Page-by-page port beside Astro.** A working method, adopted as the *process* for A: Astro stays working until the Next.js app passes the same tests, then Astro is deleted.

Owner picked A; process C applies.

## Decisions

**Structure.** The Next.js app is built next to the Astro app until cutover. Because Astro uses `src/pages` and Next.js treats `src/pages` as the Pages Router, the new app lives in its own folder (working name `next-app/`) with its own `package.json`. At cutover, Astro files are deleted and `next-app/` contents move to the repo root in one commit. Exact asset-sharing mechanism (symlink vs. build-time copy) is the builder's call; constraint is no binary duplication in git.

**Content.** `portfolio.ts` is copied into the new app and used unchanged first. Content edits are frozen during migration, or applied to both copies.

**Rendering split.** Almost everything is a Server Component. Client Components only where the browser is required: Journey mode, interactive background, the evidence disclosure if it needs state, and mobile menu. Each `'use client'` boundary is a deliberate lesson.

**Routes.** `app/page.tsx` (home), `app/projects/[slug]/page.tsx` with `generateStaticParams` (visible projects with `detailPage`), `app/not-found.tsx` (exports `404.html` under static export).

**Metadata and SEO.** `generateMetadata` replaces `Base.astro` head logic: title, description, canonical, Open Graph, `noindex` when `SITE_URL` is unset. `app/sitemap.ts` and `app/robots.ts` (force-static) replace `finalize-build.mjs`; behaviour without `SITE_URL` stays identical (`Disallow: /`, no sitemap, no canonical). JSON-LD is emitted as a `<script type="application/ld+json">`. `resolveSiteUrl` is reused as is.

**Mode flash.** The pre-paint inline script that sets `data-portfolio-mode` moves into the root layout as an inline script, with `suppressHydrationWarning` on `<html>`. This is the main hydration pitfall and gets its own lesson.

**Journey.** Parity first: port the existing `journey.ts` behaviour inside a Client Component (`useEffect`), preserving keyboard focus trap, Escape, native dialog, reduced-motion, and graceful degradation. Idiomatic React rewrite is an optional final lesson.

**Build.** `prepare-assets.mjs` keeps running before `next build`, with its output pointed at the new app's `public/`. `finalize-build.mjs` is deleted. Output directory is `out/` instead of `dist/`.

**Tests.** `smoke.mjs` and `journey-smoke.mjs` are the definition of done: change default origin/port, replace the `dist/sitemap.xml` check with `out/sitemap.xml`, run against a static server on `out/`. Parity is also checked by comparing the Astro build and the Next.js build route by route (title, headings, links, image count).

**Deploy.** Cloudflare Pages build command `npm run build`, output directory `out`, `NODE_VERSION=24.21.0`, `SITE_URL` only in Production. README and `CONTENT_GUIDE.md` (Indonesian) updated at cutover.

## Lesson plan (each is a small PR-sized step, owner writes the code)

1. **Scaffold and tooling.** Create `next-app/`, TypeScript, static export config, copy `portfolio.ts` and CSS, fonts via local `@fontsource` imports. Concept: App Router layout, `app/` structure, `next.config`.
2. **Static shell.** Root layout, Header, Footer, SectionHeading, Icon, Arrow. Concept: Server Components, props, composing layouts.
3. **Home page sections** from data (hero, work, about, experience, education, credentials, research, contact). Concept: data-driven rendering, `<img>` vs `next/image` under export.
4. **Project detail pages.** `[slug]` route, `generateStaticParams`, `notFound()`, next-project link. Concept: dynamic routes and static generation.
5. **Metadata, sitemap, robots, JSON-LD.** Concept: Metadata API, metadata routes, env vars at build time.
6. **Mode script and Client Components.** Mobile menu, background canvas, pause button. Concept: `'use client'`, effects, hydration, `suppressHydrationWarning`.
7. **Journey mode.** Port behaviour with parity. Concept: client boundaries around legacy DOM logic, refs, cleanup.
8. **Tests and parity.** Point smoke tests at `out/`, fix diffs. Concept: verifying a static export.
9. **Cutover.** Move to repo root, delete Astro and old scripts, update docs, deploy preview on Cloudflare Pages, then production.
10. *(Optional)* Rewrite Journey in idiomatic React.

Each lesson ends with: what the owner built, what to run to check it, and one question the owner should be able to answer.

## Risks

- Hydration mismatches from the pre-paint mode script and `sessionStorage`.
- Canvas background and Journey are the only DOM-heavy parts; most likely source of regressions.
- `src/pages` naming collision during coexistence (handled by separate folder).
- Node 22 in the sandbox vs Node 24 pinned; Next.js may need Node ≥ 20/22 but the project pin must be respected for final verification.
- Image handling under static export differs from the usual Next.js tutorials; the owner should expect docs to disagree with this setup.

## Left to the builder

Next.js version pin; asset-sharing mechanism during coexistence; exact folder name; whether the evidence disclosure needs a Client Component or can stay `<details>`; CSS import order details.

## Open questions for the owner

None blocking at draft time; see "calls made" in the hand-off message.
