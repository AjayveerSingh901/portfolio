# Implementation Roadmap — Ajayveer Singh Developer Portfolio

> **Workflow Rule (Every Step):** `Discuss → Code → Code Review → Manual Test (1440px / 768–1024px / 390px) → Commit & Push`
> **Project Root:** `C:\Users\ajayv\.gemini\antigravity\scratch\portfolio`
> **Last Updated:** 2026-12-28

---

## Phase 0 — Documentation & Decisions *(Current Step)*
- [x] Inspect reference portfolio (`https://amnakhan1323.github.io/Portfolio/`) and note strengths + concrete defects.
- [x] Verify existing local assets (`pulsebalance/store-assets/slides/01-hero.png`–`07-diagrams.png`).
- [x] Create `doc/PRD.md`, `doc/DESIGN_SYSTEM.md`, `doc/ROADMAP.md`, and `doc/PROJECT_STATUS.md`.
- [x] **Verify Public GitHub Repos:** Confirmed `pulsebalance`, `Teach-Scene-AI`, and `marry-mint` are all public, and pulled verified technical details from their READMEs.
- [x] **User Confirmations Integrated:** `B.Sc. Computer Science` (MJPRU), startup-scoped Tech Titans bullets, PDF-only resume download (`public/Ajayveer_Singh_Resume.pdf`), and `Source` links enabled for all 3 projects.
- [ ] **User Green Light:** Approve docs & confirm start of Phase 1 (plus Resume PDF generation).

> **Gate:** Do NOT write any application code until Phase 0 is approved.

---

## Phase 0.5 — Design Stage (Stitch) *(Review Ready)*
- [x] Create Stitch project (`projects/12267605756126012762`) & design system (`assets/10252813102229286951`) matching `doc/DESIGN_SYSTEM.md`.
- [x] Generate Desktop Portfolio, Mobile (390px), and PulseBalance Case-Study Modal screens.
- [ ] **User Review & Approval:** Lock visual layout, spacing, and card hierarchy (or tweak in Stitch) before Phase 1 coding.

---

## Phase 1 — Project Scaffold & Design Tokens *(Complete)*
**Goal:** Clean runnable static-export Next.js repo with exact palette, fonts, layout shell, and centralized typed data.
- [x] Initialize Git repo (`AjayveerSingh901/portfolio`) + Next.js 16.5.3 (App Router), TypeScript strict mode, Tailwind CSS v4, `framer-motion`, `lucide-react`, `cobe`.
- [x] Configure `next.config.ts` for **GitHub Pages static export**: `output: "export"`, `images: { unoptimized: true }`, `basePath: "/portfolio"` (and `.nojekyll` + GitHub Actions deploy workflow).
- [x] Configure `Space Grotesk`, `Inter`, and `JetBrains Mono` via `next/font/google`.
- [x] Add CSS variables & Tailwind theme tokens + kinetic keyframes from `doc/DESIGN_SYSTEM.md` (`#0B1220`, `#111C33`, `#60A5FA`, `#E2E8F0`, `#F8FAFC`).
- [x] Create typed data layer under `src/data/` (`profile.ts`, `experience.ts`, `skills.ts`, `projects.ts`, `achievements.ts`).
- [x] Copy & verify PulseBalance slides (`01-hero.png`–`07-diagrams.png`) into `public/images/pulsebalance/`.
- [x] Generate clean, single-column, **1-page ATS-friendly** **`public/Ajayveer_Singh_Resume.pdf`** (verified page count = 1).
- [x] Configure base SEO metadata, `overflow-x: clip`, reduced-motion rules, and skip-to-content link.
- **Verify:** `npm run typecheck`, `npm run lint`, and `npm run build:pages` all pass (`out/.nojekyll`, PDF, 7 slides, rewritten `/portfolio/` links verified).
- **Commit:** `chore: scaffold portfolio project and design system tokens`

---

## Phase 2 — Navbar, Scroll-Progress Bar & Hero Section *(Complete)*
**Goal:** Crisp above-the-fold first impression with zero WebGL lag, live animations, and zero overlap.
- [x] Build fixed sticky navbar (`About`, `Experience`, `Tech`, `Projects`, `Achievements`, `Contact`), active section scroll-spy (`layoutId` underline), `Resume ↓` & `GitHub ↗` pills, and accessible mobile/compact drawer.
- [x] Build top `3px` sky-blue gradient scroll-progress bar (`scaleX` spring transform).
- [x] Build 60fps Canvas 2D animated topographic wireframe waves + mouse-reactive constellation particles.
- [x] Build 2-column Hero: status badge, animated gradient `h1`, headline/tagline, intro, shimmer CTAs, social icons (incl. X `@darkspecterK`), bouncing scroll-mouse cue, and right-column interactive **3D-tilt Glassmorphic Shipped Systems Hub**.
- **Verify:** Passed live browser QA at `1440×900`, `768×1024`, and `390×844` (zero overlap, live animated canvas & bars confirmed, drawer open/close works, zero overflow, zero console errors).
- **Commit:** `feat: add sticky navbar, scroll progress bar, and hero section`

---

## Phase 3 — About, Engineering Pillars & Experience Timeline *(Complete)*
**Goal:** Tight, authentic developer story and career proof with animated SVG diagrams.
- [x] Build shared `SectionHeading` (animated gradient underline) and `SpotlightCard` (cursor-tracking radial glow).
- [x] Build `#about` section: eyebrow + `Overview.` + underline, concise bio, 3 equal-height Engineering Pillar cards (`Full-Stack Web`, `Mobile Engineering`, `AI & Media Pipelines`) with looping animated SVG diagrams (`PillarDiagram`).
- [x] Build `#experience` section: scroll-drawn glowing vertical timeline spine, pulsing briefcase node, desktop left date rail, and **Tech Titans Company** (`Jan 2025 – Jun 2025`, Noida, On-site) verified bullets.
- **Verify:** Passed `typecheck`, `lint`, `build`, and live browser QA at `1440×900`, `768×1024`, and `390×844` (equal heights, 2+1 balanced tablet grid, live SVG animations confirmed, 0 overflow, 0 console errors).
- **Commit:** `feat: add overview pillars and experience timeline`

---

## Phase 4 — Technologies Icon Grid & Marquee *(Complete)*
**Goal:** Scannable core stack matching Ajayveer's real skills with halo lighting & floor shadows.
- [x] Build `#tech` categorized icon grid (`Languages`, `Web & Mobile`, `Data, AI & Cloud`) using 19 crisp inline brand SVG icons (`TechIcon`) + halo glow + elliptical floor shadows (`lg:grid-cols-8` keeps all 3 rows on 1 clean line each!).
- [x] Add lightweight CSS-only infinite edge-faded marquee strip (pauses on hover, static wrap under `prefers-reduced-motion`).
- **Verify:** Clean alignment at `390px`, `768px`, and `1440px`; marquee verified actively scrolling with zero horizontal overflow or console errors.
- **Commit:** `feat: add categorized technologies grid and marquee`

---

## Phase 5 — Projects Grid, Filter Tabs & Case-Study Modal *(Complete)*
**Goal:** Flagship section showcasing all 3 real shipped apps with real PulseBalance slides.
- [x] Build `#projects` header + animated `layoutId` filter tabs (`All`, `Mobile`, `AI`, `Full-Stack`).
- [x] Build reusable `ProjectPreview` + equal-height cards with pinned `mt-auto` single-row actions (`Live Demo ↗`, `Source`, `Details`).
- [x] Frame **PulseBalance** using real slide `01-hero.png` (zero cropping); build animated previews for **TeachScene AI** and **Marry Mint**.
- [x] Build accessible `CaseStudyModal`: interactive 7-slide gallery for **PulseBalance (`01-hero.png`–`07-diagrams.png`)**, highlights, stack tags, live/repo/APK links, keyboard `Escape`/arrows + focus restore + scroll lock.
- **Verify:** Passed `typecheck`, `lint`, `build`, filter tab tests, 7-slide gallery navigation, `Escape` close, and live QA at `1440×900`, `768×1024`, and `390×844` (0 console errors, 0 overflow).
- **Commit:** `feat: add filterable projects grid and case-study modal`

---

## Phase 6 — Achievements & Education Section *(Complete)*
**Goal:** Verifiable engineering proof and academic background over an animated twinkling starfield backdrop.
- [x] Build `StarfieldCanvas` (60fps twinkling ice/sky stars + delicate occasional shooting star, shared cleanly across `#achievements` → `#contact`).
- [x] Build `#achievements` 2-column layout: 3 clickable shipped proof cards (PulseBalance `v1.0.0`, TeachScene AI, Marry Mint) + **MJPRU, Bareilly** `B.Sc. Computer Science` (`Jul 2021 – Jul 2024`, `Grade A`) spotlight card.
- **Verify:** Zero duplicated Hero/About filler numbers; balanced aligned columns, live shooting-star animation confirmed, 0 overflow & 0 console errors at `1440px`, `768px`, and `390px`.
- **Commit:** `feat: add verifiable achievements and education section`

---

## Phase 7 — Contact Section, 3D Globe & Footer *(Complete)*
**Goal:** Frictionless outreach, interactive Noida globe, and compact cohesive footer.
- [x] Build `ContactGlobe` (~5KB `cobe` interactive draggable 3D dotted globe pinned to Noida, India, seamless `mix-blend-screen` navy blend, WebGL fallback).
- [x] Build `#contact` 2-column split: direct info card (`ajayveersingh901@gmail.com`, one-click Copy Email + `aria-live`, Noida, social icons) + accessible contact form (validation, Web3Forms integration + honest pre-filled `mailto:` fallback when key is unset).
- [x] Build compact 2-row `Footer` reusing `BrandMark`, anchor links, socials, `© 2026 Ajayveer Singh`, stack credit, and `Back to top ↑`.
- **Verify:** Copy-email toggle, empty validation error, pre-filled `mailto:` fallback, auto-rotation + drag globe, centered unclipped sphere at `1440px` / `390px`, 0 overflow & 0 console errors.
- **Commit:** `feat: add contact section, copy email, and footer`

---

## Phase 8 — Polish, QA, Lighthouse Audit & Deployment
**Goal:** Production-ready ship with verified performance, SEO, and visual quality.
- [ ] Add custom OG image (`1200×630` matching Deep Navy + Cool Sky Blue brand), favicon, `robots.txt`, and `sitemap.xml`.
- [ ] Run automated check: `npm run lint`, `npm run build`, TypeScript check (`tsc --noEmit`).
- [ ] Manual QA sweep across **1440px**, **1024px**, **768px**, and **390px**: check horizontal overflow (`scrollWidth <= innerWidth`), contrast, broken images, keyboard navigation, and reduced-motion mode.
- [ ] Run Lighthouse audit (aim **≥ 95** Performance, Accessibility, Best Practices, SEO) and fix any real bottlenecks.
- [ ] Push to GitHub (`AjayveerSingh901/portfolio`) and deploy via **GitHub Actions → GitHub Pages** (`https://ajayveersingh901.github.io/portfolio/`).
- [ ] Verify live GitHub Pages URL (including `/portfolio/` asset paths, PDF download, and `basePath` images), OG preview card, external links, and contact form.
- **Commit:** `chore: finalize seo, accessibility, and production polish`

---

## Post-Launch Enhancements (Optional Backlog)
- Swap bespoke preview frames for **TeachScene AI** and **Marry Mint** with real screenshots once captured.
- Add interactive lightbox zoom inside the Case-Study Modal.
- Add Light/Dark theme toggle (if desired later).
- Add lightweight privacy-friendly analytics (e.g., Vercel Analytics).
