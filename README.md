<div align="center">

<img src="./src/app/icon.svg" width="68" height="68" alt="Ajayveer Singh dev mascot logo" />

# Ajayveer Singh — Developer Portfolio

**Full-Stack • Mobile • AI**

A fast, atmospheric, dark-mode personal developer portfolio built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Canvas 2D**, and **Cobe** — statically exported and deployed to **GitHub Pages**.

[![Live Site](https://img.shields.io/badge/Live_Site-ajayveersingh901.github.io%2Fportfolio-60A5FA?style=for-the-badge&logo=githubpages&logoColor=0B1220)](https://ajayveersingh901.github.io/portfolio/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/AjayveerSingh901/portfolio/deploy.yml?branch=main&style=for-the-badge&label=Deploy&color=34D399)](https://github.com/AjayveerSingh901/portfolio/actions)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-0B1220?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

[**Live Demo ↗**](https://ajayveersingh901.github.io/portfolio/) &nbsp;·&nbsp; [**LinkedIn**](https://www.linkedin.com/in/ajayveersingh901/) &nbsp;·&nbsp; [**GitHub**](https://github.com/AjayveerSingh901) &nbsp;·&nbsp; [**X (@darkspecterK)**](https://x.com/darkspecterK)

</div>

---

## Preview

### Hero — Flowing Topographic Waves, Constellation Particles & Interactive 3D-Tilt Card
<p align="center">
  <img src="./doc/screenshots/hero.png" alt="Portfolio hero section featuring animated topographic waves, custom mascot logo, and 3D-tilt shipped systems card" width="100%" />
</p>

### Projects — Filter Tabs, Real App Slides & 9:16 Reels Studio Preview
<p align="center">
  <img src="./doc/screenshots/projects.png" alt="Projects grid showcasing PulseBalance, TeachScene AI 9:16 Reels Studio, and Marry Mint" width="100%" />
</p>

### Contact — Twinkling Starfield, Draggable 3D Noida Globe & Live Web3Forms Form
<p align="center">
  <img src="./doc/screenshots/contact-globe.png" alt="Contact section with interactive cobe 3D dotted globe pinned to Noida, India and Web3Forms form" width="100%" />
</p>

---

## Key Features

- **60fps Animated Atmosphere (Zero Heavy 3D Bloat):**
  - `HeroCanvas`: Live drifting **topographic contour waves** + pointer-reactive sky-blue **constellation particles**.
  - `StarfieldCanvas`: Twinkling ice-white & Cool Sky Blue **starfield** with occasional shooting-star streaks behind **Achievements**, **Contact**, and **Footer**.
  - `ContactGlobe`: Lightweight (~5KB) draggable & auto-rotating **`cobe` 3D dotted WebGL globe** pinned to **Noida, India** (`28.5355° N, 77.3910° E`).
- **Tactile Motion & Micro-Interactions:**
  - Spring-smoothed `3px` gradient **scroll-progress bar** & sliding Framer Motion **`layoutId`** active navbar underline.
  - Custom hand-crafted **`BrandMark`** dev mascot emoji SVG logo (also reused as `src/app/icon.svg` favicon).
  - Upgraded mobile/tablet **glassmorphic command navigation drawer** with numbered cards, icons, hints, and quick social strip.
  - Reusable **`SpotlightCard`** with zero-rerender cursor-tracking radial border glow.
  - Respects **`prefers-reduced-motion`** via `MotionConfig` + CSS media queries (with pure CSS `animate-eq-bar` equalizer bars).
- **Looping Animated SVG Architecture Diagrams:**
  - Live `REQUEST · RESPONSE`, `SQLITE · TIMER LOOP`, and `PROMPT · RENDER MP4` (`9:16 REEL`) diagrams in **Overview**.
- **Categorized Core Stack & Marquee:**
  - 21 inline SVG brand icons across **Languages** (`TypeScript`, `JavaScript`, `Python`, `Java`, `SQL`, `C`, `C++`), **Web & Mobile**, and **Data, AI & Cloud** — with ambient halos, floor shadows, and an edge-faded marquee.
- **Interactive Projects & 7-Slide Case-Study Modal:**
  - Filterable by `All` / `Mobile` / `AI` / `Full-Stack` with real **PulseBalance** slides (`01-hero.png`–`07-diagrams.png`), keyboard navigation (`←` / `→` / `Escape`), focus restoration, and body scroll lock.
- **Live Contact & Preview-First Links:**
  - Serverless **Web3Forms** contact form with inline validation, loading/success/error states, honest `mailto:` fallback when unconfigured, and one-click **Copy Email**.
- **SEO & Social Sharing:**
  - Custom `1200×630` Open Graph card (`public/og-image.png`), mascot favicon, `robots.txt`, and `sitemap.xml`.

---

## Featured Projects

| Project | Category | Stack | Links |
| :--- | :--- | :--- | :--- |
| **PulseBalance** | Mobile (Android) | React Native, Expo SDK 58, TypeScript, SQLite (WAL v5), Zustand, EAS Build | [Live Site](https://ajayveersingh901.github.io/pulsebalance/) · [Source](https://github.com/AjayveerSingh901/pulsebalance) · [APK v1.0.0](https://github.com/AjayveerSingh901/pulsebalance/releases/tag/v1.0.0) |
| **TeachScene AI** | AI · Full-Stack | React 19, TypeScript, Node.js, Remotion, MongoDB Atlas, SQLite, Gemini, Kokoro/Azure, AWS S3 | [Live Demo](https://teach-scene-ai.vercel.app/) · [Source](https://github.com/AjayveerSingh901/Teach-Scene-AI) |
| **Marry Mint** | Full-Stack | Next.js 16, React 19, TypeScript, Tailwind CSS, MongoDB Atlas, Argon2id, AWS S3 | [marrymint.site](https://marrymint.site) · [Source](https://github.com/AjayveerSingh901/marry-mint) |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export `output: "export"`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) + custom Deep Midnight Navy (`#0B1220`–`#111C33`) & Cool Sky Blue (`#60A5FA`) design system
- **Animation & 3D:** Framer Motion, custom Canvas 2D (`HeroCanvas`, `StarfieldCanvas`), `cobe` (~5KB WebGL globe)
- **Icons & Fonts:** `lucide-react`, inline brand SVGs, `Space Grotesk` / `Inter` / `JetBrains Mono` via `next/font/google`
- **Forms & Hosting:** Web3Forms + GitHub Actions → GitHub Pages

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # CI check + GitHub Pages static deploy
├── doc/                           # PRD, Design System, Roadmap, Status & screenshots
├── public/
│   ├── images/pulsebalance/       # 7 real Android app store slides
│   ├── og-image.png               # 1200×630 Open Graph preview image
│   ├── robots.txt & sitemap.xml   # SEO crawl metadata
│   └── .nojekyll                  # Serves _next/ assets on GitHub Pages
├── scripts/og/generate-og.mjs     # Reproducible OG card generator
└── src/
    ├── app/                       # layout.tsx, globals.css, icon.svg, page.tsx
    ├── components/                # Navbar, Hero, HeroCanvas, HeroVisual, BrandMark,
    │                              # About, PillarDiagram, Experience, Tech, Projects,
    │                              # CaseStudyModal, Starfield, Achievements, Contact,
    │                              # ContactGlobe, Footer, ResumeButton, SpotlightCard
    ├── data/                      # Centralized typed real data (profile, experience,
    │                              # skills, projects, achievements)
    └── lib/site.ts                # basePath helper for /portfolio/ asset resolution
```

---

## Local Development

```bash
# 1. Install dependencies
npm ci

# 2. Optional: enable live contact form locally
cp .env.example .env.local
# Add NEXT_PUBLIC_WEB3FORMS_KEY=your_key to .env.local

# 3. Run dev server
npm run dev
```

### Verification Commands

```bash
npm run typecheck    # Next typegen + strict tsc --noEmit
npm run lint         # ESLint (core-web-vitals + TypeScript)
npm run build        # Local static export (out/)
npm run build:pages  # GitHub Pages static export with basePath=/portfolio
```

---

## Deployment (GitHub Pages)

1. Push to `main` — GitHub Actions runs `typecheck`, `lint`, and `next build` with `NEXT_PUBLIC_BASE_PATH=/portfolio`.
2. In **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
3. Add repository secret **`NEXT_PUBLIC_WEB3FORMS_KEY`** under **Settings → Secrets and variables → Actions** for direct contact form delivery.

---

## License & Author

Built by **Ajayveer Singh** — Noida, Uttar Pradesh, India  
📧 [ajayveersingh901@gmail.com](mailto:ajayveersingh901@gmail.com) · 🔗 [ajayveersingh901.github.io/portfolio](https://ajayveersingh901.github.io/portfolio/)
