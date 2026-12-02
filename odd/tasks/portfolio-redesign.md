# Portfolio Redesign — Cosmic Glass + CSS Scroll-Driven Animations

## Objective

Rebuild the Astro portfolio into a dark cosmic glassmorphic experience with
GSAP-like pinned scroll narratives (`#historia`, `#trabajo`), a redesigned
projects grid with real screenshots, a lightbox, and a dark contact section.

Source plan: `/home/jhobadev/.gemini/antigravity-cli/brain/f7b62d36-e9e2-4a4b-ba71-a78cdba12ac2/implementation_plan.md`

## Scope

- `src/layouts/Layout.astro`, `src/components/*`, `src/pages/index.astro`
- `src/styles/scroll-animations.css`, `tailwind.config.mjs`
- `src/assets/portfolio/*` and `public/img/projects/*`

## Tasks

- [x] Prepare assets: CV pages, GitHub captures, profile photo.
- [x] Blur the diploma ID number (`1.005.647.144`) with Pillow and verify visually.
- [x] Run each project locally and capture project screenshots (TyperMaster,
      Todo App, ChatPDF, Zombie Game, InvestiFlow, Dev Books).
- [x] Build the cosmic design system (fonts, gradients, glass, buttons).
- [x] Implement `ScrollZoomStage` with native `view-timeline` + `animation-range`
      (pin + scrub + staggered 3D card entry + CTA reveal).
- [x] Build `HeroSection`, `LightboxModal`, glass `Navbar` with mobile menu,
      dark `ProjectCard` with scroll reveal.
- [x] Assemble `index.astro`: Hero, Historia, Trabajo, Proyectos
      (InvestiFlow, Zombie Game, Todo App TS, TyperMaster, ChatPDF), Contact, footer.
- [x] Remove the Reading List project.
- [x] Fix the CV download link to `/Curriculum.pdf`.
- [x] Verify production build, desktop/mobile visuals, lightbox, mobile menu.

### V2 Refinements (Branch: `feat/portfolio-redesign`, Strategy: `ask-on-risk`)

- [x] **T-V2-1** *(Route: delegated writer)* Upgrade typography (`Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`), editorial copywriting (2-paragraph Hero bio), mockup-scale glowing tech cards in `HeroSection.astro`, and scroll-linked `Navbar.astro` blur/opacity (`scroll(root block)`).
- [x] **T-V2-2** *(Route: delegated writer)* Rebuild `ScrollZoomStage.astro` + `scroll-animations.css` for 1-at-a-time full-height alternating left/right slides with contextual narrative text in `#historia` and `#trabajo`, using `contain` ranges + `visibility` guards for symmetric forward/reverse scroll, plus featured `ProjectCard.astro` dual-image crossfade in `index.astro` (keeping `#contact` static).
- [x] **T-V2-3** *(Route: parent verification + headless Chrome CDP)* Run `npm run build` and headless Chrome verification across forward scroll, reverse scroll, navbar blur transition, Lightbox clicks, CV download, and projects hover crossfade; polish `ProjectCard.astro` badge placement and `szCta` opacity plateau.

### V2 Verification Evidence

- `npm run build`: exited with code 0 (`1 page(s) built in 3.28s`, `33/33` optimized WebP images generated).
- Headless Chrome CDP verification (`1440x900` desktop & `430x932` mobile) on `dist/`:
  - `CSS.supports('animation-timeline: view()') === true` and `CSS.supports('animation-timeline: scroll()') === true`.
  - Navbar scroll transition: at `scrollY=0` `rgba(0, 0, 0, 0)` + `blur(0px)`; at `scrollY=300` `rgba(6, 7, 20, 0.88)` + `blur(20px)`; reverses cleanly to `rgba(0, 0, 0, 0)` when scrolling back up to `scrollY=0`.
  - `#historia` & `#trabajo` forward and reverse scroll: verified symmetric 1-slide-at-a-time visibility (`opacity: 1.00`, `visibility: visible`, `pointerEvents: auto` on active slide only; `0.00`/`hidden`/`none` on inactive slides) across all checkpoints in both directions.
  - Anchor jump (`a[href="#historia"]`): lands at `secTop: 0` with `.sz-intro` visible (`opacity: 1.00`).
  - Lightbox modal: opens on slide click (`open: true`, `2 / 9`) and closes cleanly.
  - `#projects`: all 5 cards (`InvestiFlow`, `Zombie Game`, `TyperMaster`, `ChatPDF`, `Todo App TS`) reach `opacity: 1.00`.
  - Mobile (`430x932`): `scrollWidth === 430 === innerWidth` (no horizontal overflow).
  - Work-unit commit 1 (assets): `c605a44` (`feat(assets): add CV, blurred diploma, GitHub and project captures`).
  - Work-unit commit 2 (UI v2): `ae1461e` (`feat(ui): redesign portfolio with CSS scroll-driven stages, Hero and projects`).

### V3 Feedback Refinements (Branch: `feat/portfolio-redesign`)

- [x] **T-V3-1** *(Route: delegated writer)* Upgrade `TechIcon.astro` (`Python` two-tone, `Gemini` 4-stop gradient, `FastAPI` crisp emblem) and refine Hero tech tiles in `HeroSection.astro`; convert `Navbar.astro` + `scroll-animations.css` to a subtle full-width edge bar with gradual scroll-driven blur (`0px -> 320px`, `blur(10px)`).
- [x] **T-V3-2** *(Route: delegated writer)* Remove translucent card container around images in `ScrollZoomStage.astro`, add staggered smooth scroll transitions for `.sz-slide-media` and `.sz-slide-copy` in `scroll-animations.css`, and fix `LightboxModal.astro` purple `::selection` tint on rapid arrow clicks (`select-none` + `draggable="false"`).
- [x] **T-V3-3** *(Route: parent verification + headless Chrome CDP)* Re-run `npm run build` (`3.48s`, 33 WebP images) and headless Chrome CDP checks: gradual navbar blur (`0` -> `5px`/`0.28` -> `10px`/`0.56` -> `0` on reverse), symmetric `.sz-slide-media`/`.sz-slide-copy` transitions forward & reverse, rapid 5x mouse clicks on `#lightbox-next` (`selectionText: ""`, `userSelect: "none"`, no purple tint), and `430x932` mobile (`scrollWidth === 430`).
  - Work-unit commit 3 (UI v3): `61e210e` (`fix(ui): refine SVG tech icons, subtle scroll navbar, containerless slides and lightbox selection`).

### V4 Readability & Pacing Polish (Branch: `feat/portfolio-redesign`)

- [x] **T-V4-1** *(Route: delegated writer + parent verification)* Slim down `Navbar.astro` (`py-2`, `h-8 w-8`), widen `ScrollZoomStage.astro` (`max-w-7xl`, `lg:col-span-8`, `lg:max-h-[86vh]`, `1800px` lightbox), and lengthen scroll dwell time (`920vh`/`760vh` in `index.astro`, `18%..82%` full-opacity media plateau in `scroll-animations.css`). Verified with `npm run build` (`3.11s`, 26 WebP) and Chrome CDP forward/reverse check.

## Verification Evidence

- `npm run build` — completed, 1 page generated, all `astro:assets` images optimized.
- Desktop screenshots (1440x900): hero, pinned `#historia` at multiple scroll
  positions, pinned `#trabajo`, projects, contact.
- Mobile screenshots (430x932): hero, historia flow, projects, open menu.
- Lightbox: opens from CV/GitHub cards, shows `1 / 9`, arrow navigation works,
  `Escape` closes.
- Mobile menu: `aria-expanded` toggles and the panel renders.
- No page or console errors in the browser runs.
- `CSS.supports('animation-timeline: view()')` is true in Chrome.

## Notes

- ChatPDF's Cloudinary OCR quota was exhausted (50 ops/month), so the upload was
  intercepted locally for the screenshot; the chat answer came from the real
  Gemini API against a local demo PDF.
- Zombie Game required updating retired Gemini models:
  `gemini-2.0-flash-lite-001` → `gemini-3.5-flash-lite` and
  `gemini-2.5-flash-image-preview` → `gemini-2.5-flash-image`.
- Real project captures replaced the placeholders proposed in the plan.
- Fallback for browsers without `animation-timeline: view()` is CSS-only: the
  pinned track collapses into a normal readable flow (no JS scroll listener).
- Extra captures kept for future animations: `chat-pdf-landing.webp`,
  `zombie-game-start.webp`, `investiflow-board.webp`, `typermaster-results.webp`.
- `astro check` was not run because `@astrojs/check` is not installed in the
  project; the production build was used as the template/type gate.
- Engram mirror pending: the memory server cannot resolve the project from the
  `/home/jhobadev/Escritorio/Dev` workspace root (multiple git repos). The
  portfolio project resolves correctly when the memory cwd is the repo itself.

## Next Steps

- Review the design in a real browser (`npm run dev` or `npm run preview`).
- Decide whether to keep the extra captures (`*-landing.webp`, `*-board.webp`,
  `typermaster-results.webp`) for future hover/slideshow animations.
- Commit the portfolio changes when ready.
