# Product Requirements Document (PRD) — Ajayveer Singh Developer Portfolio

> **Status:** v2.0 — Shipped Live (v2 Upgrade Coded — Pending Review & QA Gates)
> **Project Path:** `C:\Users\ajayv\.gemini\antigravity\scratch\portfolio`
> **Live Site:** `https://ajayveersingh901.github.io/portfolio/`
> **Last Updated:** 2027-01-02

---

## 1. Product Vision & Goals

Build a fast, high-craft, recruiter- and founder-ready personal developer portfolio for **Ajayveer Singh** (`Full-Stack, Mobile & AI Engineer`) that showcases shipped and actively built full-stack, mobile, and AI products—alongside how he works in the open—without heavy 3D lag, overlapping layouts, or repetitive filler stats.

### Primary Goals
1. **Immediate credibility (first 5 seconds):** Clear positioning (*Full-Stack, Mobile & AI Engineer*), smooth cycling role subtitle, `4/4 Public` systems hub card, location, status, and zero visual clutter.
2. **Process & proof over hype:** Show *how* Ajayveer builds (`Docs & Design → Build → Code Review → Real-Device Test → Ship & Maintain`), what he is actively building right now (`#now`), and **4 public GitHub projects** with verifiable commit milestones, unit tests, and real screenshots.
3. **Brand consistency:** Deep Midnight Navy + Cool Sky Blue visual identity matching Ajayveer's LinkedIn banner.
4. **Performance & reliability:** Zero heavy WebGL/GLTF scenes; lightweight `.jpg` assets (`~60 KB` per slide), Canvas 2D atmospheres, and `~5 KB` `cobe` globe.
5. **Responsive precision:** Clean, zero-overlap layouts across **Desktop (1440px)**, **Tablet (768–1024px)**, and **Mobile (390px)**.

---

## 2. Target Audience

| Audience | What They Need Quickly |
| --- | --- |
| **Tech Recruiters & Hiring Managers** | Clear headline, Freelance + Tech Titans experience, education (`B.Sc. Computer Science`, Grade A), core stack, and frictionless contact within 1–2 scrolls. |
| **Engineering Leads & CTOs** | Real engineering workflow (`#now`), architecture depth (SQLite WAL v7, AlarmManager timers, Kotlin Multiplatform `Room KMP v1` + `MediaStore`, AI video pipeline, RBAC wedding workspace), automated unit tests (`53/53`), and public repos. |
| **Freelance / Product Clients** | Live deployed apps they can open immediately (`PulseBalance`, `TeachScene AI`, `Marry Mint`) and active engineering cadence (`Orvio Player`, `Updated` badges). |

---

## 3. Technical Architecture

| Decision | Choice | Status |
| --- | --- | --- |
| **Framework** | **Next.js 16 (App Router, Turbopack) + React 19 + TypeScript (strict) + Tailwind CSS v4** (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) | **Live** |
| **Theme** | **Dark-only** (Deep Midnight Navy `#0B1220`–`#111C33` + Cool Sky Blue `#60A5FA` + ice-white) | **Live** |
| **Hosting** | **GitHub Pages** (`https://ajayveersingh901.github.io/portfolio/`, GitHub Actions deploy workflow, dynamic `basePath: "/portfolio"`) | **Live** |
| **Motion & Graphics** | `framer-motion` (`<MotionConfig reducedMotion="user">`), Canvas 2D (`HeroCanvas`, `StarfieldCanvas`), pure SVG animations, `lucide-react`, `cobe` 3D globe | **Live** |
| **Contact Delivery** | **Web3Forms API** (`NEXT_PUBLIC_WEB3FORMS_KEY` in GitHub Actions secret + gitignored `.env.local`) with pre-filled `mailto:` fallback & one-click copy-email | **Live** |
| **Navigation Power Tool** | `⌘K` / `Ctrl+K` Quick Jump Command Palette (`CommandPalette.tsx`) | **Live** |

> **Hard Constraints:** Zero fabricated metrics, zero course/bootcamp mentions anywhere, zero heavy Three.js/GLTF scenes, and zero external secret commits.

---

## 4. Reference Analysis vs. Improvements

Reference inspected (inspiration only — zero copied code/content): `https://amnakhan1323.github.io/Portfolio/` and cycling role inspiration from `https://nkb-portfolio-one.vercel.app/#top`.

| Area | Reference Site | Our Portfolio Improvement |
| --- | --- | --- |
| **Navbar** | Fixed bar with links, scroll-progress bar, CTA pills | Clean fixed bar (`About`, `Now`, `Experience`, `Tech`, `Projects`, `Achievements`, `Contact`), `layoutId` active underline, `⌘K` palette button, `GitHub ↗` pill, and glassmorphic mobile/tablet drawer. |
| **Hero Visual** | Heavy Three.js 3D PC desk + monitor; overlapping stats | **Zero heavy GLTF.** 2-col grid: cycling role subtitle + CTAs on left, 3D-tilt glassmorphic **`4/4 Public` `shipped-systems.json` Hub** on right with zero overlap. |
| **Working Style & Active Focus** | Not present | Dedicated **`#now`** section right after About showing **Build Philosophy**, **interactive 5-step workflow** with real proof notes, and live **Currently Building** rows (`Orvio Player`, `PulseBalance`, `RAG & GenAI`). |
| **Color Palette** | Dark indigo + purple (`#915eff`) | **Deep Midnight Navy (`#0B1220`–`#111C33`)**, **Cool Sky Blue (`#60A5FA`)**, soft **ice-white (`#E2E8F0` / `#F8FAFC`)**. |
| **Projects Grid** | Unbalanced slots & reused generic art | **4 public projects** in a perfectly balanced **`2×2` desktop & tablet grid** with `Updated` date badges, category filter tabs (`All / Mobile / AI / Full-Stack`), `7`-slide PulseBalance `.jpg` gallery, animated TeachScene AI (9:16 Reels) & Marry Mint previews, and clean milestone tracker for Orvio Player (no decorative player UI). |
| **Tech Stack** | Static icon grid | Categorized single-row desktop icon grid (`8 / 6 / 9`) with halo glow, floor shadows, CSS marquee, and **interactive click-to-trace project cross-referencing**. |
| **Contact** | Form beside heavy 3D Earth WebGL canvas | 2-col split: info card (Copy Email, Noida, socials) + live Web3Forms form + **`~5 KB` draggable `cobe` globe** pinned to Noida, India (`mix-blend-screen`). |

---

## 5. Information Architecture & Sections (Top to Bottom)

1. **Top Scroll-Progress Bar + Sticky Navbar** (`#hero`–`#contact` + `⌘K` Quick Jump + `GitHub ↗`)
2. **Hero (`#hero`)** — Status badge, animated gradient `h1`, **smooth cycling role subtitle** (`Full-Stack Web Developer`, `Mobile Developer · React Native & Kotlin`, `AI Engineer · GenAI & RAG`, `Full-Stack Engineer · Next.js & Node.js`), intro, CTAs, socials, and **`4/4 Public` `shipped-systems.json` Hub**.
3. **About / Overview (`#about`)** — Concise bio + 3 equal-height Engineering Pillar cards (`Full-Stack Web`, `Mobile Engineering`, `AI & Media Pipelines`) with looping animated SVG diagrams.
4. **How I Work & Currently Building (`#now`)** — Build Philosophy 1-liner, interactive 5-step workflow (`Docs & Design`, `Build`, `Code Review`, `Real-Device Test`, `Ship & Maintain`) revealing real proof notes, plus active focus panel (`Orvio Player`, `PulseBalance`, `RAG & GenAI`).
5. **Experience (`#experience`)** — Connected vertical glowing timeline with **Freelance Full-Stack & Mobile Developer** (`Jul 2025 – Present`, Remote) and **Tech Titans Company** (`Jan 2025 – Jun 2025`, On-site Noida).
6. **Technologies (`#tech`)** — 3 categorized rows with **Kotlin** & **RAG / GenAI** added (`23` icons total), click-to-trace project cross-ref, and continuous CSS marquee.
7. **Projects (`#projects`)** — Filterable **`2×2` grid** with **`Updated` date badges** and interactive `CaseStudyModal`:
   - `PulseBalance` (refreshed `.jpg` slides, `488` diagrams, `244` exercises, `DB v7`, `53/53` tests)
   - `TeachScene AI` (9:16 Instagram Reels animated preview, live studio)
   - `Marry Mint` (RBAC/RSVP/S3 animated preview, live product)
   - `Orvio Player` (architecture & real-commit milestone tracker, `Step 2.3`, public repo)
8. **Achievements & Education (`#achievements`)** — 3 shipped proof cards (`PulseBalance v1.0.0 · 53/53 Tests`, `TeachScene AI`, `Marry Mint`) + **B.Sc. Computer Science** (`MJPRU, Bareilly`, `Jul 2021 – Jul 2024`, `Grade A`) over twinkling `StarfieldCanvas`.
9. **Contact (`#contact`) & Footer** — Direct info + Copy Email + Web3Forms API form + draggable `cobe` Noida globe + compact 2-row footer reusing `BrandMark`.

---

## 6. Verified Real Content Inventory

### Personal Profile
- **Name:** Ajayveer Singh
- **Location:** Noida, Uttar Pradesh, India
- **Headline:** `Full-Stack, Mobile & AI Engineer | Next.js, React Native, Kotlin & GenAI`
- **Short Tagline:** `Full-Stack • Mobile • AI`
- **Email:** `ajayveersingh901@gmail.com`
- **GitHub:** `https://github.com/AjayveerSingh901`
- **LinkedIn:** `https://www.linkedin.com/in/ajayveersingh901/`
- **X (Twitter):** `@darkspecterK` (`https://x.com/darkspecterK`)

### Experience
- **Freelance Full-Stack & Mobile Developer** (`Jul 2025 – Present`, Remote)
- **Tech Titans Company** — Full Stack Developer Intern (`Jan 2025 – Jun 2025`, 6 mos, Noida, On-site)

### Education
- **MJPRU, Bareilly** — **B.Sc. Computer Science** (`Jul 2021 – Jul 2024`, Grade A)

### Public GitHub Projects (All 4 Verified via `gh`)

| Project | Category | Timeline | Updated | Verified Highlights | Stack | Links |
| --- | --- | --- | --- | --- | --- | --- |
| **PulseBalance** | Mobile | Dec 2026 – Present | Dec 2026 | Free, ad-free, zero-login Android app (`v1.0.0`); `488` custom offline Male & Female diagrams (`7.71 MB`) across `244` exercises; `8` body-area Collections; `36` guided starter routines; Edit Custom Routine & Edit Copy; `3` workout engines; exact `AlarmManager` timers; local SQLite (`WAL`, `v7`) + optional Profile & Goals (zero BMI); 8-week SVG charts; JSON backup/restore; **`53/53`** unit tests | React Native, Expo SDK 58, Expo Router, TypeScript, SQLite, Zustand, react-native-svg, EAS Build | [Live](https://ajayveersingh901.github.io/pulsebalance/) · [Source](https://github.com/AjayveerSingh901/pulsebalance) · [APK v1.0.0](https://github.com/AjayveerSingh901/pulsebalance/releases/tag/v1.0.0) |
| **TeachScene AI** | AI, Full-Stack | Jan 2026 – Present | Dec 2026 | Prompt-to-narrated `1080×1920` vertical explainer MP4 studio with synchronized motion graphics & captions; storyboard revision workflow; Kokoro AI / Azure Speech / ElevenLabs narration; Reels review flow; private versioned AWS S3 & health probes | React 19, TypeScript, Node.js, Remotion, MongoDB Atlas, SQLite, Google Gemini, Kokoro AI, Azure Speech, AWS S3, Docker, Vercel, Render | [Live](https://teach-scene-ai.vercel.app/) · [Source](https://github.com/AjayveerSingh901/Teach-Scene-AI) |
| **Marry Mint** | Full-Stack | Nov 2026 – Present | Dec 2026 | Role-based Indian wedding workspace (`Live · Actively Updating`); no-account guest invitations & RSVP links; Argon2id + 7-day HttpOnly sessions; AWS S3 photo sharing (`1 GB` quota + staging lifecycle); GitHub Actions CI & Biome checks | Next.js 16, React 19, TypeScript, Tailwind CSS, MongoDB Atlas, AWS S3, Vercel | [Live](https://marrymint.site) · [Source](https://github.com/AjayveerSingh901/marry-mint) |
| **Orvio Player** | Mobile | Dec 2026 – Present | Jan 2027 | Kotlin Multiplatform local video & music player (`androidApp` + `shared`): Stitch UI tokens (`1.1`), KMP skeleton (`1.2`), `PlayerEngine` contract (`1.3`), Orvio theme & floating dock (`1.4–1.5`), `Room KMP` schema `v1` (`2.1`), runtime media permissions (`2.2`), `MediaStore` scanner (`2.3`) | Kotlin, KMP, Android, Room KMP, MediaStore, Gradle | [Source](https://github.com/AjayveerSingh901/OrvioPlayer) *(In Development)* |

> **Private Repos Excluded:** `rag-pipeline-demo` remains private and is intentionally excluded from public links.

### Media Assets (`public/images/pulsebalance/`)
Refreshed 31 Dec 2026 Demo Mode `.jpg` slides (~438 KB total, down from ~4.1 MB `.png`):
`01-hero.jpg`, `02-library.jpg`, `03-strength.jpg`, `04-timer.jpg`, `05-progress.jpg`, `06-privacy.jpg`, `07-diagrams.jpg`.

---

## 7. Non-Functional Requirements & Quality Targets

- **Performance:** Lightweight static export, `.jpg` compressed slides, zero GLTF/Three.js overhead, `CLS < 0.05`.
- **SEO & Social Sharing:** Semantic HTML, metadata keywords (incl. `Kotlin`, `KMP`, `GenAI`, `RAG`, `Orvio Player`), `public/og-image.png` (`1200×630`), `src/app/icon.svg`, `robots.txt`, `sitemap.xml`.
- **Accessibility:** WCAG AA contrast (≥ 4.5:1 body text), keyboard-navigable tabs/modal/palette, visible sky-blue focus rings, `prefers-reduced-motion` honored globally.
- **Code Hygiene:** TypeScript strict mode, centralized typed `src/data/*`, zero ESLint errors, manual gated review before every commit.
