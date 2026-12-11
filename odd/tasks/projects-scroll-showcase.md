# Projects Scroll Showcase — Per-Project Scroll-Driven Animations & Live Captures

## Objective

Replace the static project cards in `#projects` with per-project scroll-driven
introductions and multi-capture showcases matching the look, feel, and CSS
`view-timeline` choreography of `#historia` and `#trabajo`. Verify existing
project screenshots, boot the 5 sibling applications in `../` (using Docker for
databases/services as needed) to capture any missing UI screens, and integrate
them with Lightbox support.

## Scope

- `src/components/ScrollZoomStage.astro`
- `src/styles/scroll-animations.css`
- `src/pages/index.astro`
- `src/assets/portfolio/projects/*` (imported optimized project captures)
- `odd/tasks/projects-scroll-showcase.md`

## Constraints & Decisions

- Branch: `feat/portfolio-redesign`
- Delivery strategy: `ask-on-risk`
- Forecast: ~350–420 authored lines (CSS, Astro templates, data, docs) + project image assets.
- Do not duplicate `ScrollZoomStage` logic; parameterize the existing component for both archive/evidence stages and project stages.
- Preserve existing `#historia` and `#trabajo` behavior, Lightbox zooming, reduced-motion fallbacks, and mobile responsiveness (`scrollWidth === innerWidth`).
- Do not expose or commit secrets from sibling project `.env` files.
- Cleanly stop all temporary local dev servers and Docker containers started for screenshot capture.

## Existing Image Audit

Existing captures in `public/img/projects/` (all `1600x900` `.webp`, 9 total):
- **InvestiFlow** (2): `investiflow.webp` (Dashboard), `investiflow-board.webp` (Kanban board) — missing Home/landing, Document Editor, and Lexi AI chat.
- **Zombie Game** (2): `zombie-game-start.webp` (Start screen), `zombie-game.webp` (Scene 1 + Narrando bar) — missing interactive turn/input progression view.
- **TyperMaster** (2): `typermaster.webp` (Active typing test), `typermaster-results.webp` (Results metrics) — missing setup/settings view and persisted score history view.
- **ChatPDF** (2): `chat-pdf-landing.webp` (Landing), `chat-pdf.webp` (Q&A chat, bottom input cropped) — missing PDF upload dropzone and uncropped Q&A chat.
- **Todo App TS** (1): `todo-app.webp` (Main list, top-right logout clipped) — insufficient (only 1 image); missing auth screen, uncropped list, and filter/completed views.

Verdict: Existing images are **not sufficient** for per-project scroll-driven showcases. Live captures are needed across all 5 projects.

## Tasks

- [x] **T1** *(Route: direct local runtime & browser capture)* Boot the 5 sibling projects in `../` (Docker PostgreSQL/Redis where required), capture crisp `1600x900` PNG screenshots of missing screens into `src/assets/portfolio/projects/` (alongside retained crisp captures), verify every capture visually, and stop all temporary services/containers.
  - Acceptance: Every project has 3–4 sharp, unclipped `1600x900` captures in `src/assets/portfolio/projects/` with realistic content; temporary containers/processes stopped.
  - Risk tier: Medium (local Docker/dev processes only; no production or remote changes).
  - Evidence: Captured and visually verified 17 `1600x900` PNG files in `src/assets/portfolio/projects/` (4 InvestiFlow, 3 Zombie Game, 4 TyperMaster, 3 ChatPDF, 3 Todo App TS); `docker ps` empty and temporary servers stopped.
- [x] **T2** *(Route: delegated writer attempted -> documented inline fallback after 429 `RESOURCE_EXHAUSTED`)* Parameterize `ScrollZoomStage.astro` to support project showcases (nested heading level `h2`/`h3`, optional `technologies` badges via `TechIcon`, custom `ctaHeading` / `ctaNote`, optional `nextHref`/`nextLabel`, and 3-slide overlap tuning) while keeping `#historia` and `#trabajo` intact.
  - Acceptance: `ScrollZoomStage.astro` handles both existing sections and project sections without duplicated keyframes or layout code.
  - Risk tier: Medium.
- [x] **T3** *(Route: inline fallback after 429 `RESOURCE_EXHAUSTED` + headless Chrome verification)* Wire the `#projects` section header with quick-jump project links and 5 `ScrollZoomStage` project showcases in `src/pages/index.astro`, run `npm run build` and headless Chrome CDP checks (forward/reverse scroll, anchor navigation, Lightbox, mobile layout, zero console errors), and record work-unit commits.
  - Acceptance: `npm run build` exits 0; all 5 project stages animate symmetrically forward/reverse, Lightbox opens every project capture, mobile has zero horizontal overflow.
  - Risk tier: Medium.

## Verification Evidence

- **T1** (commit `df51b10`, `feat(assets): capture 17 project screenshots for scroll showcases`): 17 PNG files (`1600x900`) verified via Python Pillow + visual readback in `src/assets/portfolio/projects/`:
  - `investiflow-{dashboard,board,editor,chat}.png` (Docker `pgvector/pgvector:pg16` + `staging-api:latest` + Vite)
  - `zombie-game-{start,scene-1,turn-2}.png` (Next.js + Gemini story/image/TTS)
  - `typermaster-{history,settings,typing,results}.png` (Docker `postgres:16-alpine` + FastAPI + Gemini + Vue)
  - `chat-pdf-{landing,upload,chat}.png` (Astro + Svelte + Gemini SSE, Astro dev toolbar hidden)
  - `todo-app-{auth,list,filters}.png` (Docker `postgres:16-alpine` + FastAPI + React/TS)
- **T2 & T3** (`npm run build`): exited 0 (`1 page(s) built in 18.42s`, `55/55` optimized images).
- **Headless Chrome CDP verification (`1440x900` desktop & `430x932` mobile on `dist/`)**:
  - `CSS.supports('animation-timeline: view()') === true`.
  - `#projects` quick-jump cards: all 5 cards reach `opacity: 1`.
  - All 7 `ScrollZoomStage` tracks (`#historia`, `#trabajo`, `#proyecto-investiflow`, `#proyecto-zombie-game`, `#proyecto-typermaster`, `#proyecto-chatpdf`, `#proyecto-todo-app`): `introOp=1.00`, `reverseIntroOp=1.00`, all slides reach peak `opacity > 0.90`, `ctaMaxOp=1.00`.
  - Lightbox on `#proyecto-investiflow` slide 0: `open: true`, `counter: '10 / 26'`, `title: 'Panel de Proyectos'`, `naturalWidth: 1600`.
  - Anchor jump `#projects a[href="#proyecto-chatpdf"]`: lands at `intro opacity: 1`.
  - Mobile (`430x932`): `scrollWidth: 430 === innerWidth: 430` (zero horizontal overflow).
  - Console/page errors: `0`.

## Next Step

Review visually in `npm run dev` / `npm run preview` and push/merge `feat/portfolio-redesign` when ready.
