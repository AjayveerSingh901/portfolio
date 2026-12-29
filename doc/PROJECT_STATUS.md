# Project Status — Ajayveer Singh Developer Portfolio

> **Purpose:** Single source of truth for step-by-step progress, review gates, manual test checks, and commits.
> **Project Root:** `C:\Users\ajayv\.gemini\antigravity\scratch\portfolio`
> **Workflow per Step:** `Discuss → Code → Code Review → Manual Test (1440px / 768–1024px / 390px) → Commit & Push`
> **Last Updated:** 2026-12-28

---

## Current Snapshot

- **Active Phase:** Phase 8 — Launch Ready *(Complete — Deploying to GitHub Pages)*
- **Next Phase:** Optional Post-Launch (connect Web3Forms key, real screenshots for TeachScene AI & Marry Mint)
- **App Code Written:** Phase 1 scaffold (`src/app/`, `src/data/`, `src/lib/`, `.github/workflows/deploy.yml`, `scripts/resume/`)
- **Git / Repo:** `https://github.com/AjayveerSingh901/portfolio` (public, `main`)
- **Live URL:** Pending Phase 8 deployment (`https://ajayveersingh901.github.io/portfolio/`)

---

## Phase Tracker

| Phase | Step | Discuss | Code | Review | Test (1440 / 768–1024 / 390) | Commit & Push | Status |
| --- | --- | :---: | :---: | :---: | :---: | :---: | --- |
| **0** | Documentation (`PRD.md`, `DESIGN_SYSTEM.md`, `ROADMAP.md`, `PROJECT_STATUS.md`) | Done | N/A | Done | N/A | Pending (Phase 1 init) | **Complete** |
| **0.5** | Visual Design Stage (**Stitch** + Kinetic Motion Spec) | Done | N/A | Done | N/A | N/A | **Complete** |
| **1** | Project Scaffold (Next.js 16 static export for GitHub Pages), Tokens, Data & ATS Resume PDF | Done | Done | Done | Build/PDF Verified | Done | **Complete** |
| **2** | Sticky Navbar, Scroll-Progress Bar & Zero-Overlap Animated Hero | Done | Done | Done | Passed (1440 / 768 / 390) | Done | **Complete** |
| **3** | Overview Pillars (`#about`, live SVG diagrams) & Experience Timeline (`#experience`) | Done | Done | Done | Passed (1440 / 768 / 390) | Done | **Complete** |
| **4** | Categorized Technologies Icon Grid (`#tech`, halo glow + floor shadows) & Marquee | Done | Done | Done | Passed (1440 / 768 / 390) | Done | **Complete** |
| **5** | Filterable Projects Grid & 7-Slide Case-Study Modal (`#projects`) | Done | Done | Done | Passed (1440 / 768 / 390) | Done | **Complete** |
| **6** | Verifiable Achievements & Education (`#achievements`) + Starfield Backdrop | Done | Done | Done | Passed (1440 / 768 / 390) | Done | **Complete** |
| **7** | Contact Section, Copy Email, `cobe` 3D Globe & Footer (`#contact`) | Done | Done | Done | Passed (1440 / 768 / 390) | Done | **Complete** |
| **8** | SEO, OG Image, Favicon, `robots.txt`/`sitemap.xml`, Final QA & Pages Workflow | Done | Done | Done | Passed (1440 / 768 / 390) | Done | **Complete** |

---

## Locked-In Decisions

| Item | Decision | Source |
| --- | --- | --- |
| **Brand Palette** | Deep Midnight Navy (`#0B1220`–`#111C33`) + Cool Sky Blue (`#60A5FA`) + soft ice-white (`#E2E8F0` / `#F8FAFC`) — zero purple, zero heavy WebGL | User request |
| **Resume Format** | PDF download only: `public/Ajayveer_Singh_Resume.pdf` (1-page, single-column ATS-friendly; no `/resume` web page) | User confirmed (`1`) |
| **Education** | **B.Sc. Computer Science** — MJPRU, Bareilly (`Jul 2021 – Jul 2024`, Grade A) | User confirmed |
| **Experience** | Full Stack Developer Intern — Tech Titans Company, Noida (`Jan 2025 – Jun 2025`, 6 mos, On-site) with 3 honest startup-scoped impact bullets | User confirmed (`2`) |
| **Public Project Repos** | Verified via GitHub (`AjayveerSingh901`): `pulsebalance`, `Teach-Scene-AI`, `marry-mint` — all 3 cards get `Live Demo ↗`, `Source`, and `Case Study` | Verified via `gh` |
| **PulseBalance Slides** | 7 real PNG slides verified on disk (`01-hero.png`–`07-diagrams.png`) | Verified locally |
| **Stack** | Next.js (App Router) + TypeScript + Tailwind CSS (`output: "export"`, `images: { unoptimized: true }`, `basePath: "/portfolio"`) | User confirmed (`1`) |
| **Theme** | **Dark-only** (Deep Midnight Navy + Cool Sky Blue + ice-white) | User confirmed (`2`) |
| **Hosting** | **GitHub Pages** (`https://ajayveersingh901.github.io/portfolio/`, repo `AjayveerSingh901/portfolio`) | User confirmed (`3`, `4`) |
| **Contact Form** | **Web3Forms / Formspree** (static-safe, zero backend) + direct `mailto:` & copy-email button | User confirmed (`4`) |
| **Private Repos Excluded** | `OrvioPlayer` & `rag-pipeline-demo` are private and excluded from public links | Verified via `gh` |

---

## Open Decisions Before Coding Phase 1

- [ ] Review & approve Phase 0.5 Stitch designs (Desktop, Mobile, Case-Study Modal) — or request Stitch edits.
- [ ] Approve starting Phase 1 scaffold (Next.js static export + Resume PDF).

---

## Documentation Inventory

- [doc/PRD.md](./PRD.md) — Goals, reference vs. improvements, section specs, verified real content & GitHub highlights.
- [doc/DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Navy & Sky Blue tokens, typography, spacing, responsive grids, 10 anti-overlap rules.
- [doc/ROADMAP.md](./ROADMAP.md) — Step-by-step build checklist across Phases 0–8.
- [doc/PROJECT_STATUS.md](./PROJECT_STATUS.md) — Live tracker & delivery log *(this file)*.

---

## Assets Checklist

- [x] `pulsebalance/store-assets/slides/01-hero.png` – `07-diagrams.png` (ready to copy into `public/images/pulsebalance/` in Phase 1)
- [x] `public/Ajayveer_Singh_Resume.pdf` (generated & verified 1-page A4 ATS PDF, 113 KB)
- [ ] Optional: Real screenshots for **TeachScene AI** & **Marry Mint** *(custom architectural previews built first; swap anytime)*
- [ ] Optional: Profile portrait photo *(not required for proposed Developer Snapshot Card hero)*
- [x] Custom OG Image (`1200×630`, `public/og-image.png`) & emoji mascot favicon (`src/app/icon.svg`)

---

## Session & Change Log

| Date | Phase | Summary |
| --- | --- | --- |
| 2026-12-28 | 0 | Inspected reference site (`amnakhan1323.github.io/Portfolio/`), checked local PulseBalance slides, created `PRD.md`, `DESIGN_SYSTEM.md`, `ROADMAP.md`. |
| 2026-12-28 | 0 | Verified public GitHub repos (`pulsebalance`, `Teach-Scene-AI`, `marry-mint`) & READMEs via `gh`; locked in `B.Sc. Computer Science`, PDF-only resume, and Tech Titans startup bullets. |
| 2026-12-28 | 0 | Added `doc/PROJECT_STATUS.md` as live phase-by-phase tracker. |
| 2026-12-28 | 0.5 | Created Stitch project `12267605756126012762`, applied `Midnight Navy & Cool Sky Blue` design system (`assets/10252813102229286951`), and generated 3 screens (Desktop, Mobile 390px, PulseBalance Case-Study Modal) for user review. |
| 2026-12-28 | 0.5 | Re-inspected reference site specifically for animations & atmospheric depth; upgraded `doc/DESIGN_SYSTEM.md` with Kinetic Motion & Atmosphere Spec (animated flowing Canvas 2D topographic waves + particles, starfield behind Contact, `Framer Motion` staggered choreography & sliding navbar underline, looping SVG technical diagrams, cursor spotlight tilt cards, floating halo tech icons, and ~5KB interactive `cobe` globe pinned to Noida, India). |
| 2026-12-28 | 1 | Scaffolded Next.js 16.5.3 + React 19 + Tailwind v4 + Framer Motion + Lucide + Cobe static export for GitHub Pages (`basePath: "/portfolio"`), added GitHub Actions workflow, typed `src/data/*`, copied 7 PulseBalance slides, and generated verified 1-page ATS Resume PDF (`public/Ajayveer_Singh_Resume.pdf`). Verified `typecheck`, `lint`, and `build:pages` pass (`out/.nojekyll`, PDF, 7 slides, rewritten links). |
| 2026-12-28 | 1 | Created public GitHub repo `AjayveerSingh901/portfolio` and pushed initial commit `93c628e` (31 files). |
| 2026-12-28 | 2 | Built `Navbar` (3px spring scroll-progress bar, `layoutId` active underline, mobile/tablet drawer), `HeroCanvas` (60fps animated topographic waves + mouse-reactive constellation particles), `HeroVisual` (interactive 3D-tilt glassmorphic shipped-systems hub + pulsing bars + floating badges), `Hero`, and `SocialIcon`. Passed `typecheck`, `lint`, `build`, and live browser QA at `1440×900`, `768×1024`, and `390×844` (0 console errors, 0 horizontal overflow, zero overlap). |
| 2026-12-28 | 2 | Added custom emoji mascot logo (`BrandMark` with `useId()`), upgraded glassmorphic command menu drawer, wrapped app in `MotionProvider` (`reducedMotion="user"`), guarded scroll-spy `nearBottom`, switched `HeroCanvas` to `documentElement` `mouseleave`, and removed `"Offline-First"` outside PulseBalance. Verified `typecheck`, `lint`, `build:pages`, `build`, and committed/pushed Phase 2. |
| 2026-12-28 | 3 | Built reusable `SectionHeading`, `SpotlightCard`, `PillarDiagram` (3 looping animated SVG diagrams: `REQUEST · RESPONSE`, `SQLITE · TIMER LOOP`, `PROMPT · RENDER MP4`), `AboutSection`, and `ExperienceSection` (2 connected milestones: Freelance `Jul 2025 – Present` + Tech Titans `Jan 2025 – Jun 2025`, seamless continuous glowing spine). Synced 1-page ATS Resume PDF (`AI & Machine Learning` subtitle + Freelance entry). Aligned `#about` bottom tag pills to 1 single row. Passed `typecheck`, `lint`, `build`, and live QA. |
| 2026-12-28 | 4 | Built `TechIcon` (19 crisp inline SVG marks + halo glow metadata) and `TechSection` (3 single-row desktop categories `5/6/8` with halo-lit icon discs, elliptical floor shadows, and edge-faded continuous CSS marquee). Fixed orphan `Git` wrap using `lg:grid-cols-8`. Passed `typecheck`, `lint`, `build`, and live QA at `1440×900`, `768×1024`, and `390×844` (0 console errors, 0 overflow). |
| 2026-12-28 | 5 | Built `ProjectPreview` (real PulseBalance `01-hero.png` slide + animated TeachScene AI storyboard/waveform/playhead + animated Marry Mint RBAC/RSVP/S3 gallery), `CaseStudyModal` (accessible 7-slide gallery with arrow/keyboard nav, focus restore & Escape close), and `ProjectsSection` (sliding `layoutId` filter tabs `All/Mobile/AI/Full-Stack`, single-row card actions). Passed `typecheck`, `lint`, `build`, and live QA across `1440×900`, `768×1024`, and `390×844`. |
| 2026-12-29 | 6 | Built `StarfieldCanvas` (60fps twinkling ice/sky stars + occasional shooting-star streak spanning Achievements → Contact) and `AchievementsSection` (3 verifiable shipped proof cards + `B.Sc. Computer Science` Grade A spotlight card). Re-verified single-row `#projects` buttons (`y ≈ 780.46`). Passed `typecheck`, `lint`, `build`, and live QA at `1440×900`, `768×1024`, and `390×844` (0 console errors, 0 overflow). |
| 2026-12-29 | 6 | Upgraded `TeachScene AI` preview (`ProjectPreview.tsx`) and `AI & Media Pipelines` diagram (`PillarDiagram.tsx`) to **9:16 Instagram Reels-style vertical phone frames** (`1080×1920`, animated waveform, captions, progress scrubber, side action dots). Rebuilt & verified live at `1440×900` and `390×844` (0 errors, 0 overflow). |
| 2026-12-29 | 7 | Built `ContactGlobe` (~5KB interactive draggable `cobe` 3D dotted globe pinned to Noida, India; fixed DPR `2` centering + `mix-blend-screen` seamless navy blending), `ContactSection` (one-click Copy Email, validation, Web3Forms API wiring + honest pre-filled `mailto:` fallback), and compact 2-row `Footer` reusing `BrandMark`. Passed `typecheck`, `lint`, `build`, and live QA at `1440×900`, `768×1024`, and `390×844` (0 console errors, 0 overflow). |
| 2026-12-29 | 8 | Matched `AI & Machine Learning` Hero pill sky-blue border/glow, converted 5 equalizer bars to pure CSS keyframes (`animate-eq-bar`), silenced `turbopack.root` warning, wired `NEXT_PUBLIC_WEB3FORMS_KEY` in `deploy.yml`, added `src/app/icon.svg` mascot favicon, generated `public/og-image.png` (1200×630), added `public/robots.txt` & `public/sitemap.xml`, and verified clean `typecheck`, `lint`, `build:pages`, and `build`. |
