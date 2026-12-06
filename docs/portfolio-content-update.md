# Portfolio Content Update — Dec 2026

Repo: `portofolio-website` (Next.js, local dev at `http://127.0.0.1:3000/`)

## Rules for this task

- **Content only.** Do not change layout, styling, animations (GSAP/Lenis), routing, or components unless a step below says so. The design was just updated and must stay as is.
- Inspect first: find where each piece of content lives (data file, MDX, or component) before editing. If content is hard-coded in several places, change it in all of them.
- Do not invent numbers, metrics, deployments, certifications, or results. Copy the text below exactly. Anything marked `[CONFIRM]` must stay out of the build until Ikhsan replaces it — leave a `TODO(confirm)` comment instead of guessing.
- Keep the existing tone: honest, specific, no "expert" or production claims for demo/academic projects.
- After editing, run lint/build and check `/`, `/about/`, and every `/projects/*` page in the browser.

---

## 1. Fix outdated thesis claim (About + HR Policy RAG)

The thesis is no longer the HR Policy RAG project.

**About page → "Research & Writing" → "Undergraduate thesis" block:** replace the whole block with:

> **Undergraduate thesis** — In progress
> Thesis work in applied AI, currently in the proposal stage.

- Remove the "Explore the thesis project" link.
- Do not add a thesis title.

**Everywhere else:** search the codebase for `thesis` and `skripsi`. Remove any text that calls HR Policy RAG a thesis (project card, project detail page, metadata/description, CV text if it's in the repo). HR Policy RAG stays as a normal completed project.

## 2. Fix availability text

Current footer on About: `Open to opportunities · Available to start immediately · Flexible schedule`

Replace with:

> Currently interning at NawaTara · Open to opportunities from February 2027

Also check the homepage intro ("Open to internships and collaboration.") and any `metadata`/OG description, and make them consistent with this text.

## 3. Add NawaTara internship to "Experience & Leadership"

Add it as the **first (most recent) entry**, same component/format as the existing entries.

```
Date:     October 2026 – Present
Label:    Internship
Title:    Software Engineer Intern
Org:      PT Nawasena Nusantara Technology (NawaTara) · Bekasi · Hybrid
```

Description (bullets or short paragraph, whichever the component supports):

- Performed black-box, business-flow, and role/permission testing on web applications, including an operational process management system [CONFIRM: product name allowed publicly? e.g. "DAWA Control"], and reported bugs to the development team.
- Tested and reviewed additional internal web applications, including an alumni community app and an AI assistant [CONFIRM: product names allowed publicly?].
- Contributed to feature development, including a freelancer and salary-expense feature (deployed) and an asset management feature with map integration [CONFIRM: status — finished or still in progress?].
- Building an AI-assisted QA automation tool for the team (in progress).

Notes:
- No certificate link for this entry.
- No metrics (bug counts, coverage, %) — none have been measured.
- Until the `[CONFIRM]` items are resolved, use the generic wording without product names.

## 4. Add a QA skill group (About → Technical Focus)

Add a new group after "Software & Workflows":

```
QUALITY ASSURANCE
Black-box testing
Role & permission testing
Business-flow testing
Bug reporting
```

[CONFIRM] Only add `Next.js` / `PostgreSQL` to "Software & Workflows" if Ikhsan personally wrote code with them at NawaTara.

## 5. Project cards & detail pages — consistency

Use the HR Policy RAG detail page as the quality standard (Overview → Approach → Evaluation context → Limitations → Contributions → Technology).

For every project, make sure it has: type label, status, technology list, and a working link.

| Project | Status label | Technology to show | Check |
|---|---|---|---|
| SupportOps AI | Demo | React, TypeScript, FastAPI, SQLAlchemy, scikit-learn, Ollama | Keep "demo, not production" wording |
| HR Policy RAG Assistant | Completed | (already correct) | Remove thesis wording (step 1) |
| AgriScan AI | Academic project | Python, TensorFlow/Keras, OpenCV, Flask | — |
| PestGuard | Academic project | Python, TensorFlow, Flask | Stack is currently missing |
| Museum Catur Indonesia | [CONFIRM: status] | [CONFIRM: actual stack] + Midtrans Snap | Stack is currently missing |
| MLOps / ML Workflow | Coursework | [CONFIRM: e.g. MLflow, GitHub Actions — only what was used] | Has no link — add repo link or remove the card |

If the project data has no `status` field, add one and show it in the existing card style (reuse an existing label/tag style, no new design).

## 6. Bugs to check on the Index page

1. **Duplicate entry:** page text shows `(06) MLOps / Machine Learning Workflow` twice. Check whether it is a hover-preview element or a real duplicate render (check both GRID and LIST views). If it's a duplicate, fix the list mapping/key.
2. **Missing links:** the accessibility tree only shows links for SupportOps AI and HR Policy RAG. Make sure AgriScan, PestGuard, Museum Catur, and MLOps cards are real `<a href>` / `<Link>` elements (not click handlers only), and that they're present in the DOM before animation/lazy-load reveals them.
3. **Name on homepage:** header shows "Ikhsan Haidar©26" only. Make sure the full name "Mohamad Ikhsan Haidar" appears in the page `<title>` (already OK) and in visible text or an `<h1>` (can be visually subtle/screen-reader-only if the design needs it).

## 7. Optional — only after confirmation

- **Automation QA Hermes** project card (status: In progress). [CONFIRM] Requires Pak Ibnu's permission since it's an internal NawaTara tool and the repo is private. If approved, the detail page shows only: problem, approach, planned architecture, technology — **no results section yet**.
- **Dapur Fiku (Asah capstone)** — do not add until there is a working MVP to show.
- **Medium:** if there are published articles, list title + link. If none yet, keep the single "Read my writing on Medium" link as is.

## 8. Do not touch

- Certifications grouping (already good).
- Journal article block (CHAIN, DOI) — accurate as is.
- HR Policy RAG evaluation wording (100% baseline on synthetic dataset) — already properly scoped.
- AWS AI Practitioner — do **not** add (exam not passed).

## Done checklist

- [ ] No page calls HR Policy RAG a thesis
- [ ] Availability text updated everywhere (incl. metadata)
- [ ] NawaTara entry added, `[CONFIRM]` items left as TODO, not guessed
- [ ] QA skill group added
- [ ] Every project has status + stack + working link
- [ ] Index duplicate and missing-link issues checked/fixed
- [ ] `npm run lint` and `npm run build` pass
- [ ] CV PDF in `/public/documents/` flagged for a separate update (same thesis/experience issues)
