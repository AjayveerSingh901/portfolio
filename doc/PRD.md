# Product Requirements Document (PRD) — Ajayveer Singh Developer Portfolio

> **Status:** Draft v1.0 — Docs Only (awaiting user approval & pending real-data items before coding)
> **Project Path:** `C:\Users\ajayv\.gemini\antigravity\scratch\portfolio`
> **Last Updated:** 2026-12-28

---

## 1. Product Vision & Goals

Build a fast, high-craft, recruiter- and founder-ready personal developer portfolio for **Ajayveer Singh** that showcases shipped full-stack, mobile, and AI products with verifiable engineering proof—without heavy 3D lag, overlapping layouts, or repetitive filler stats.

### Primary Goals
1. **Immediate credibility (first 5 seconds):** Clear positioning (*Full-Stack • Mobile • AI*), location, status, primary actions (`View Projects`, `Resume`, `Contact`), and zero visual clutter.
2. **Proof over hype:** Feature 3 real shipped projects with live demos, real screenshots (starting with PulseBalance's 7 store slides), filter tabs, and a clean case-study detail modal.
3. **Brand consistency:** Deep Midnight Navy + Cool Sky Blue visual identity matching Ajayveer's LinkedIn banner.
4. **Performance & reliability:** Zero heavy WebGL/Three.js scenes; target Lighthouse **95+** across Performance, Accessibility, Best Practices, and SEO.
5. **Responsive precision:** Clean, zero-overlap layouts across **Desktop (1440px)**, **Tablet (768–1024px)**, and **Mobile (390px)**.

---

## 2. Target Audience

| Audience | What They Need Quickly |
| --- | --- |
| **Tech Recruiters & Hiring Managers** | Clear headline, Resume PDF, Tech Titans internship impact, education, core stack, and contact info within 1–2 scrolls. |
| **Engineering Leads & CTOs** | Architecture depth (offline-first SQLite WAL, AlarmManager timers, AI video pipeline, RBAC wedding workspace), real unit-test/build proof, and GitHub links. |
| **Freelance / Product Clients** | Live deployed apps they can open immediately (`PulseBalance`, `TeachScene AI`, `Marry Mint`) and a frictionless way to reach out. |

---

## 3. Proposed Technical Architecture (Pending Final Sign-Off)

| Decision | Recommended Default | Alternative | Status |
| --- | --- | --- | --- |
| **Framework** | **Next.js (App Router) + TypeScript + Tailwind CSS** (`output: "export"` static build for GitHub Pages) | — | **Confirmed** |
| **Theme** | **Dark-only** (Deep Midnight Navy `#0B1220`–`#111C33` + Cool Sky Blue `#60A5FA` + ice-white) | — | **Confirmed** |
| **Hosting** | **GitHub Pages** (`https://ajayveersingh901.github.io/portfolio/`, GitHub Actions deploy workflow, `basePath: "/portfolio"`) | — | **Confirmed** |
| **Icons** | `lucide-react` + crisp brand SVG marks | Same | Proposed |
| **Motion** | Lightweight CSS transitions + minimal Framer Motion (optional, `prefers-reduced-motion` safe) | Pure CSS + IntersectionObserver | Proposed |
| **Contact Handling** | **Web3Forms / Formspree** (zero backend secrets, works natively on GitHub Pages) + `mailto:` & copy-email button | — | **Confirmed** |
| **UI Design Step** | **Dedicated Design Stage via Stitch** (generate & approve visual design screens before coding components) | — | **Pending Confirmation** *(confirm "stage" = Stitch)* |
| **Hero Visual** | Lightweight CSS/SVG Developer Profile / Architecture Card over subtle topographic wireframe SVG (zero WebGL) | Portrait photo + subtle glow | Proposed — finalize in Design Stage |
| **Resume** | Single-column, 1-page ATS-friendly PDF download only (`public/Ajayveer_Singh_Resume.pdf`) — no `/resume` web page | External Drive link | **Confirmed** |

> **Hard Constraint:** No Three.js / WebGL `<canvas>` scenes, no fabricated metrics, and no placeholder Lorem Ipsum copy anywhere in production builds.

---

## 4. Reference Analysis vs. Improvements

Reference inspected (inspiration only — zero copied code/content): `https://amnakhan1323.github.io/Portfolio/`

| Area | Reference Site | Our Portfolio Improvement |
| --- | --- | --- |
| **Navbar** | Fixed bar with links, scroll-progress bar, `Resume ↓` and `GitHub ↗` pills; collapses to hamburger on tablet/mobile | Keep clean fixed bar, scroll-progress bar (`#60A5FA` → `#93C5FD` / ice-white), and CTA pills; ensure crisp active-link state and zero cramped wrapping at `768–1024px`. |
| **Hero Visual** | Heavy Three.js 3D PC desk + monitor; stats collide over bright monitor text on desktop (`1440px`), CTAs/social buttons collide on mobile (`390px`) | **Zero WebGL.** Dedicated 2-column grid on desktop: text/CTAs on left, clean framed Developer/Architecture Card on right with zero overlap; vertical stack on mobile/tablet. |
| **Background Motif** | Subtle topographic wireframe waves + 3D starfield canvas | Lightweight inline SVG topographic wireframe wave contour lines in soft Cool Sky Blue opacity (`<= 0.08–0.14`) — crisp at any DPI, ~0ms JS runtime. |
| **Color Palette** | Dark black-indigo + electric purple (`#915eff`) | Ajayveer's own brand: **Deep Midnight Navy (`#0B1220`–`#111C33`)**, **Cool Sky Blue (`#60A5FA`)**, soft **ice-white (`#E2E8F0` / `#F8FAFC`)**. |
| **Section Cadence** | Tracked uppercase eyebrow + bold `h2` + short gradient underline | Keep this exact clean rhythm with tighter, less repetitive vertical spacing. |
| **Repeated Stats** | Same metrics (`3 yrs`, `500+`, `35+`, `90+`) repeated across Hero, Creator, About, Tech, and Achievements | **Single-source proof:** Each key fact appears once where it adds context—never repeated 3–5×. |
| **About / Orbital Spotlight** | Orbital floating cards around portrait crowd/clip at `390px` | Skip crowded orbital layout. Clean concise bio + balanced focus pillars (`Full-Stack Web`, `Mobile & Offline-First`, `AI & Automation`). |
| **Technologies** | 7×2 icon grid in dark card + subtle scrolling text marquee | Keep clean categorized icon grid + lightweight CSS marquee (pauses on hover & respects `prefers-reduced-motion`). |
| **Projects Grid** | 5 cards leave an unbalanced slot in 3-col grid; headers reuse About wireframe SVGs instead of project visuals | **3 shipped projects** balance perfectly in a 3-column desktop grid (2-col on tablet with full-width featured 1st card or stacked clean). Add **optional filter tabs (`All` / `Mobile` / `AI` / `Full-Stack`)** and **case-study detail modal** with real screenshots. |
| **Achievements** | 5 KPI count-ups + 6 cards + PR card (repeats Hero stats) | Combine **Verifiable Achievements & Education** cleanly into one focused, proof-backed section without filler KPI count-ups. |
| **Contact** | Form beside heavy 3D Earth WebGL canvas | Clean 2-column split: left direct contact/social card (email copy, location, availability, links) + right clean message form (or direct CTA card if user prefers no form). |
| **Scroll Reveals** | Elements appear blank until scrolled into view | Never leave sections permanently invisible if JS lags or fails; subtle opacity/transform transitions with short durations and accessible fallback. |

---

## 5. Information Architecture & Sections (Top to Bottom)

1. **Top Scroll-Progress Bar + Sticky Navbar**
   - Brand mark: minimalist monogram / `Ajayveer` (`Singh` or subtle blue accent dot) — zero gimmicks.
   - Anchor links: `About`, `Experience`, `Projects`, `Achievements`, `Contact` (smooth scroll + active section indicator).
   - Right CTAs: `Resume ↓` (outlined pill) + `GitHub ↗` (solid sky-blue pill).
   - Mobile/compact drawer with accessible `44×44px` menu toggle and Escape-key close.

2. **Hero Section (`#hero`)**
   - Left column:
     - Status badge: `NOIDA, INDIA · OPEN TO OPPORTUNITIES` (or confirm exact availability phrasing).
     - Headline (`h1`): `Hi, I'm Ajayveer Singh`
     - Role line: `Full-Stack & Mobile Developer • AI & Offline-First Apps`
     - Concise 1–2 line summary highlighting real engineering focus (web platforms, offline-first mobile apps, AI video workflows).
     - Primary CTAs: `View Projects` (solid sky-blue), `Contact Me` (outlined), `Resume ↓` (subtle link/pill on mobile where navbar collapses).
     - Social icon row: GitHub, LinkedIn, X (`@darkspecterK`), Email.
   - Right column (non-overlapping):
     - Lightweight **Developer Snapshot Card** (clean code/stack window or structured identity card showing `PulseBalance v1.0.0`, `TeachScene AI`, `Marry Mint`, stack badges, and shipped-app highlights — static CSS/SVG, zero overlap, zero lag).
   - Background: Subtle navy radial glow + flowing topographic wireframe SVG waves.

3. **About & Engineering Pillars (`#about`)**
   - Eyebrow: `INTRODUCTION` → Title: `Overview.` + thin sky-blue gradient underline.
   - Tight 3–4 line first-person bio (no buzzword fluff, no stat repetition).
   - **3-column pillar grid** (stacks to 1-col on mobile, 2+1 or 3-col balanced on tablet/desktop):
     1. **Full-Stack Web** — React.js, Next.js, TypeScript, Node.js, Express, MongoDB Atlas, REST APIs.
     2. **Mobile & Offline-First** — React Native (Expo), local SQLite (WAL), exact AlarmManager timers, Zustand, EAS Build.
     3. **AI & Media Pipelines** — Google Gemini, Kokoro AI, Remotion 1080×1920 MP4 rendering, AWS S3, Docker.

4. **Work Experience Timeline (`#experience`)**
   - Eyebrow: `CAREER` → Title: `Experience.` + thin underline.
   - Clean vertical timeline (centered alternating on desktop or crisp left-aligned track for readability with 1–2 roles; **left-aligned single-rail timeline works especially well with 1 internship + optional Education milestone** so there is no awkward empty half!).
   - Verified entry:
     - **Full Stack Developer Intern — Tech Titans Company**
     - Location & Mode: `Noida, India · On-site`
     - Dates: `Jan 2025 – Jun 2025 · 6 mos`
     - Impact bullets *(honest, startup-scoped — no fabricated metrics; tweak stack names if needed)*:
       - Built and maintained responsive full-stack web features across frontend UI and REST APIs for startup product workflows.
       - Integrated backend endpoints and database operations (CRUD, validation, auth/state handling) to support end-to-end user flows.
       - Collaborated directly with a lean on-site team to debug issues, refine UI/UX responsiveness, and ship iterative product updates.
   - *Optional:* Keep Education (`MJPRU, Bareilly`) inside Achievements & Education section to keep Experience purely professional.

5. **Technologies (`#tech`)**
   - Eyebrow: `CORE STACK` → Title: `Technologies.` + thin underline.
   - Categorized icon card grid (clean grouping instead of an unstructured wall):
     - **Languages:** TypeScript, JavaScript (ES6+), Java (DSA), SQL, C++
     - **Web & Mobile:** React.js, Next.js, React Native (Expo), Node.js, Express.js, Tailwind CSS
     - **Data, AI & Cloud:** MongoDB, SQLite, REST APIs, Google Gemini, Docker, AWS S3, Vercel, Git
   - Subtle CSS marquee strip below (e.g., `Offline-First Architecture · TypeScript · SQLite WAL · Next.js · React Native · Google Gemini · REST APIs · EAS Build · CI/CD · Docker`) — pauses on hover, respects reduced motion.

6. **Projects (`#projects`)**
   - Eyebrow: `SELECTED WORK` → Title: `Projects.` + thin underline.
   - Compact filter tabs: `All` · `Mobile` · `AI` · `Full-Stack` (with smooth state switching and clear active pill; note that PulseBalance matches `Mobile`, TeachScene AI matches `AI` & `Full-Stack`, Marry Mint matches `Full-Stack`).
   - **3-column grid on desktop**, **2-column balanced grid on tablet**, **1-column on mobile**.
   - Card anatomy:
     - Top visual frame (`16:10` or `16:9` aspect ratio): real screenshot for **PulseBalance** (`01-hero.png` cropped/framed cleanly with subtle device backdrop); custom architectural preview frames for **TeachScene AI** and **Marry Mint** until real screenshots are provided.
     - Category pill + date range.
     - Title + concise 2-line value summary.
     - Up to 4–5 crisp stack tags (clean pills, not noisy `#hashtags`).
     - Action footer: `Live Demo ↗`, `Source` (only when repo URL is public), and `Case Study` button (opens modal).
   - **Case-Study Detail Modal** (keyboard `Escape` closes, focus trapped, backdrop click closes):
     - Project overview, role/date, key technical highlights (real data only), full stack tags.
     - Interactive screenshot gallery/carousel — preloaded with **PulseBalance's 7 real slides** (`01-hero.png` to `07-diagrams.png`) copied into `public/images/pulsebalance/` and optimized.
     - Direct links (`Live Site`, `GitHub Repo`, `APK Release v1.0.0` where applicable).
   - Footer link below grid: `Explore more on GitHub ↗` (`https://github.com/AjayveerSingh901`).

7. **Achievements & Education (`#achievements`)**
   - Eyebrow: `PROOF & BACKGROUND` → Title: `Achievements & Education.` + thin underline.
   - Balanced 2-column layout (tablet & desktop; stacks on mobile) containing only **verifiable facts**:
     - **Shipped Proof Highlights:**
       - `PulseBalance v1.0.0` — 100% free, ad-free, zero-login Android app shipped with APK release, 168 custom offline Male & Female exercise diagrams, 84 exercises, 28 routines, and **43/43 passing automated unit tests**.
       - `TeachScene AI` — Live prompt-to-1080×1920 MP4 educational video platform powered by Google Gemini, Kokoro AI, and Remotion.
       - `Marry Mint` — Live role-based Indian wedding planning workspace with private invite & RSVP links.
     - **Education Card:**
       - Degree: **B.Sc. Computer Science**
       - Institution: **MJPRU, Bareilly**
       - Duration: **Jul 2021 – Jul 2024**
       - Result: **Grade A**
     - *(Room to add any verified DSA/hackathon/certification badges later without layout rework.)*

8. **Contact (`#contact`) & Footer**
   - Eyebrow: `GET IN TOUCH` → Title: `Contact.` + thin underline.
   - Clean 2-column split (tablet/desktop; stacked on mobile):
     - **Left info card:** Short collaboration note, clickable email (`ajayveersingh901@gmail.com`) with **one-click Copy Email** button (`Copied!` toast state), location (`Noida, Uttar Pradesh, India`), and GitHub / LinkedIn / X (`@darkspecterK`) links.
     - **Right message card:** Accessible form (`Name`, `Email`, `Message`, inline validation, submit loading/success/error states). Provider configured via env var (`NEXT_PUBLIC_FORMSPREE_ID` / `Web3Forms` or swap to Resend).
   - **Compact 2-row Footer:**
     - Row 1: Brand name + short tagline (`Full-Stack • Mobile • AI`), anchor nav links, social icon buttons.
     - Row 2: `© 2026 Ajayveer Singh` + `Built with Next.js, TypeScript & Tailwind CSS` + `Back to top ↑`.

---

## 6. Verified Real Content Inventory

### Personal Profile
- **Name:** Ajayveer Singh
- **Location:** Noida, Uttar Pradesh, India
- **Headline:** Full-Stack & Mobile Developer | Machine Learning | Artificial Intelligence | Building AI & Offline-First Apps
- **Short Tagline:** Full-Stack • Mobile • AI
- **Email:** `ajayveersingh901@gmail.com`
- **GitHub:** `https://github.com/AjayveerSingh901`
- **LinkedIn:** `https://www.linkedin.com/in/ajayveersingh901/`
- **X (Twitter):** `@darkspecterK` (`https://x.com/darkspecterK` — confirm handle URL)

### Experience
- **Tech Titans Company** — Full Stack Developer Intern (`Jan 2025 – Jun 2025`, 6 mos, Noida, On-site)
  - Built and maintained responsive full-stack web features across frontend UI and REST APIs for startup product workflows.
  - Integrated backend endpoints and database operations (CRUD, validation, auth/state handling) to support end-to-end user flows.
  - Collaborated directly with a lean on-site team to debug issues, refine UI/UX responsiveness, and ship iterative product updates.

### Education
- **MJPRU, Bareilly** — **B.Sc. Computer Science** (`Jul 2021 – Jul 2024`, Grade A)

### Shipped Projects (All 3 Public on GitHub — Verified via `gh`)

| Project | Category Tags | Timeline | Verified Highlights | Stack | Links |
| --- | --- | --- | --- | --- | --- |
| **PulseBalance** | Mobile | Dec 2026 – Present | 100% free, ad-free, zero-login Android app (v1.0.0); 168 custom offline Male & Female exercise diagrams (84 exercises, 28 routines); 3 workout engines (Set & Rep Tracker, Guided Timer, Session Logger); exact Android lock-screen timers (`AlarmManager`); local SQLite (`WAL`, v5); Zustand; 8-week SVG charts; cross-session PR recalculation; JSON backup/restore; 43/43 automated unit tests | React Native, Expo SDK 58, Expo Router, TypeScript, SQLite, Zustand, react-native-svg, EAS Build | Live: `https://ajayveersingh901.github.io/pulsebalance/` · Source: `https://github.com/AjayveerSingh901/pulsebalance` · APK: `https://github.com/AjayveerSingh901/pulsebalance/releases/tag/v1.0.0` |
| **TeachScene AI** | AI, Full-Stack | Jan 2026 – Present | Prompt-to-narrated `1080×1920` vertical explainer MP4 studio with synchronized motion graphics & captions; content planning & storyboard revision workflow; voice narration (Kokoro AI / Azure Speech / ElevenLabs); in-browser encoding; Instagram Reels publishing flow; private versioned AWS S3 bucket & `/api/v1/health`, `/ready`, `/live` probes | React 19, TypeScript, Node.js, Remotion, MongoDB Atlas, SQLite, Google Gemini, Kokoro AI, Azure Speech, AWS S3, Docker, Vercel, Render | Live: `https://teach-scene-ai.vercel.app/` · Source: `https://github.com/AjayveerSingh901/Teach-Scene-AI` |
| **Marry Mint** | Full-Stack | Nov 2026 | Shared wedding workspace for couples & families (`events`, `tasks`, `guests`, `team`, `expenses`, `vendors`, `gallery`, `livestream`, `notifications`); no-account guest invitations & RSVP links; Argon2id + 7-day HttpOnly DB-backed sessions; AWS S3 photo sharing (1 GB quota + staging lifecycle); GitHub Actions CI & Biome checks | Next.js 16, React 19, TypeScript, Tailwind CSS, MongoDB Atlas / Mongoose, AWS S3, Vercel | Live: `https://marrymint.site` · Source: `https://github.com/AjayveerSingh901/marry-mint` |

### Existing Media Assets Verified on Disk
`C:\Users\ajayv\.gemini\antigravity\scratch\pulsebalance\store-assets\slides\`
- `01-hero.png` (620 KB)
- `02-library.png` (574 KB)
- `03-strength.png` (618 KB)
- `04-timer.png` (558 KB)
- `05-progress.png` (572 KB)
- `06-privacy.png` (558 KB)
- `07-diagrams.png` (620 KB)

---

## 7. Non-Functional Requirements & Quality Targets

- **Lighthouse Targets:** Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- **Core Web Vitals:** LCP < 2.0s, CLS < 0.05, minimal TBT (no WebGL shaders or heavy animation runtimes).
- **SEO & Social Sharing:** Semantic HTML headings (`h1` once, clean `h2`/`h3` hierarchy), meta title/description, Open Graph & Twitter card image matching the Deep Navy + Cool Sky Blue palette, favicon, `robots.txt` & `sitemap.xml`.
- **Accessibility:** WCAG AA contrast (≥ 4.5:1 body text), keyboard-accessible nav/tabs/modal with visible sky-blue focus rings, `alt` text on all images, `prefers-reduced-motion` honored globally.
- **Code Hygiene:** TypeScript strict mode, centralized typed data files (`src/data/profile.ts`, `src/data/projects.ts`, `src/data/experience.ts`, `src/data/skills.ts`), zero ESLint errors, clean git commits per step.

---

## 8. Pending User Inputs (Before Finalizing Relevant Sections)

- [x] **Exact Degree Title** — **B.Sc. Computer Science**, MJPRU, Bareilly (`Jul 2021 – Jul 2024`, Grade A).
- [x] **Resume Format** — PDF download only (`public/Ajayveer_Singh_Resume.pdf`, 1-page ATS-friendly PDF generated locally — no `/resume` web route).
- [x] **Tech Titans Company** — 3 honest, startup-scoped impact bullets drafted (editable anytime with specific tool/feature names).
- [x] **Project GitHub Repos** — Verified public via GitHub (`pulsebalance`, `Teach-Scene-AI`, `marry-mint`). All 3 cards display both `Live Demo ↗` and `Source`.
- [x] **Stack, Theme, Hosting & Contact** — Next.js (App Router, static export) + TypeScript + Tailwind CSS, **Dark-only**, **GitHub Pages** (`AjayveerSingh901/portfolio`), **Web3Forms / Formspree** + copy-email.
- [ ] Confirm **"stage" = Stitch** (connected Stitch MCP server) for visual design mockup stage before coding Phase 1.
- [ ] Optional **screenshots** for TeachScene AI & Marry Mint (clean custom UI preview frames will be crafted first and easily swapped later).
- [ ] Optional **portrait photo** and any extra verifiable achievements, certifications, or DSA milestones.
