# Implementation Roadmap — Ajayveer Singh Developer Portfolio

> **Workflow Rule (Manual Gate at Every Step):** `Discuss → Code → Code Review → Fix Findings → Manual Test (1440px / 768–1024px / 390px) → Commit & Push → README Update`
> **Project Root:** `C:\Users\ajayv\.gemini\antigravity\scratch\portfolio`
> **Live Site:** `https://ajayveersingh901.github.io/portfolio/`
> **Last Updated:** 2027-01-02

---

## v1 Launch (Phases 0–8) — *Complete & Live*

- [x] **Phase 0 — Documentation & Decisions:** Created `doc/PRD.md`, `doc/DESIGN_SYSTEM.md`, `doc/ROADMAP.md`, `doc/PROJECT_STATUS.md`. Verified public GitHub repos & `B.Sc. Computer Science` (MJPRU, Grade A).
- [x] **Phase 0.5 — Visual Design Stage (Stitch):** Project `12267605756126012762`, design system tokens, and Kinetic Motion & Atmosphere spec.
- [x] **Phase 1 — Scaffold & Design Tokens (`93c628e`):** Next.js 16.5.3 static export, React 19, TypeScript strict, Tailwind CSS v4, `framer-motion`, `lucide-react`, `cobe`, typed `src/data/*`, GitHub Actions deploy workflow.
- [x] **Phase 2 — Navbar, Scroll Progress & Hero (`bc5a93c`):** `BrandMark` mascot SVG, `Navbar` with `layoutId` active underline & glassmorphic command drawer, `HeroCanvas`, `HeroVisual`, `MotionProvider`.
- [x] **Phase 3 — Overview Pillars & Experience (`a6878ee`):** `SectionHeading`, `SpotlightCard`, looping `PillarDiagram` SVGs, Freelance + Tech Titans continuous glowing timeline.
- [x] **Phase 4 — Technologies Grid & Marquee (`dc792dc`):** Inline brand SVGs (`TechIcon`), halo glow, floor shadows, continuous CSS marquee.
- [x] **Phase 5 — Projects Grid & Case-Study Modal (`085d3ad`):** Filter tabs, 7-slide PulseBalance modal gallery, animated TeachScene AI & Marry Mint previews.
- [x] **Phase 6 — Achievements & Education (`f42fc87`):** `StarfieldCanvas`, 3 proof cards + `B.Sc. Computer Science` Grade A card, 9:16 Reels upgrade for TeachScene AI.
- [x] **Phase 7 — Contact, 3D Globe & Footer (`f331332`):** Draggable `cobe` Noida globe, Copy Email, Web3Forms API + `mailto:` fallback, compact 2-row Footer.
- [x] **Phase 8 — SEO, QA & GitHub Pages Launch (`64415c8`–`e144f77`):** OG image, mascot favicon, `robots.txt`, `sitemap.xml`, live Web3Forms `HTTP 200`, `⌘K` Quick Jump Command Palette, interactive Tech Stack cross-reference, GitHub Pages deployed.

---

## v2 Upgrade — *Working Style, Active Focus, 4th Project & Refreshed Media*

### Step 1 — Coding *(Done — Awaiting Code Review Gate)*
- [x] Refresh `public/images/pulsebalance/` to updated 31 Dec 2026 `.jpg` slides (`01-hero.jpg`–`07-diagrams.jpg`, ~438 KB total).
- [x] Update `src/data/profile.ts`: `Full-Stack, Mobile & AI Engineer` positioning, `CYCLING_ROLES`, `BUILD_PHILOSOPHY`, `WORKFLOW_STEPS` (5 real proof notes), `NOW_ITEMS`, Kotlin KMP mobile pillar tag.
- [x] Update `src/data/projects.ts`: PulseBalance Step `8.5` stats (`488` diagrams, `244` exercises, `8` Collections, `36` routines, `DB v7`, `53/53` tests), `Updated` date badges (Idea D), and add **`Orvio Player`** (`Step 2.3`, public repo, real-commit milestones).
- [x] Update `src/data/skills.ts` & `src/components/TechIcon.tsx`: add **`Kotlin`** & **`RAG / GenAI`** chips (`lg:grid-cols-9` single desktop row for Data/AI/Cloud).
- [x] Update `src/data/achievements.ts`: `PulseBalance` **`53/53 Tests`**, `488` diagrams, `244` exercises, `DB v7`.
- [x] Update `src/components/Hero.tsx` (smooth fixed-height cycling role subtitle) & `src/components/HeroVisual.tsx` (**Idea B**: `4/4 Public` Hub + `53/53 Unit Tests` pill).
- [x] Build `src/components/NowSection.tsx` (**Ideas A & C**: interactive 5-step workflow + Currently Building) and mount right after `AboutSection` in `src/app/page.tsx`.
- [x] Update `Navbar.tsx` (`Now` link, `4 public builds` hint) & `CommandPalette.tsx` (`#now` + optional `liveUrl` support).
- [x] Update `ProjectPreview.tsx` (clean **Orvio Player** Architecture & Milestone Tracker — no fake player UI), `ProjectsSection.tsx` (balanced `2×2` grid + Idea D date badges + optional `liveUrl`), `CaseStudyModal.tsx`, `TechSection.tsx`, `src/app/layout.tsx` keywords.
- [x] Upgrade `doc/PRD.md`, `doc/DESIGN_SYSTEM.md`, `doc/ROADMAP.md`, `doc/PROJECT_STATUS.md` to v2.0.

### Step 2 — Code Review *(Pending User Gate)*
- [ ] Review `git diff` across all edited/created files (accessibility, reduced motion, zero fabricated facts, zero course mentions, zero stray files).
- [ ] Report findings only — wait for user approval before fixing.

### Step 3 — Fix Review Findings *(Pending User Gate)*
- [ ] Apply only approved fixes from Code Review.

### Step 4 — Manual Testing & Build Verification *(Pending User Gate)*
- [ ] Run `typecheck`, `lint`, `build:pages`, and `build`.
- [ ] Live visual QA at `1440px`, `768–1024px`, and `390px` (cycling subtitle, `#now` interactive tabs, `2×2` Projects grid, refreshed PulseBalance `.jpg` modal slides, Orvio Player milestones, `Kotlin` & `RAG / GenAI` cross-ref, `⌘K`).

### Step 5 — Commit, Push & Verify Live *(Pending User Gate)*
- [ ] Commit & push `AjayveerSingh901/portfolio` (`main`).
- [ ] Verify GitHub Pages deployment succeeds live.

### Step 6 — README Updates & LinkedIn Copy *(Pending User Gate)*
- [ ] Update `portfolio/README.md` and `AjayveerSingh901/AjayveerSingh901/README.md`.
- [ ] Deliver copy-paste-ready LinkedIn Headline & About draft.

---

## Future Backlog (Optional)
- Capture real screenshots for **TeachScene AI** and **Marry Mint** to swap in over animated preview cards.
- Add **PulseBalance** Google Play Store link once Step `8.6` `.aab` ships.
- Add **Orvio Player** APK / demo link once playback milestones ship.
- Add Light/Dark toggle or privacy-friendly analytics if desired later.
