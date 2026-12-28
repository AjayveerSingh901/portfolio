# Design System — Ajayveer Singh Developer Portfolio

> **Status:** Draft v1.0 — Deep Midnight Navy & Cool Sky Blue Brand System
> **Inspiration:** LinkedIn Banner Palette + clean structural rhythm (zero purple, zero heavy WebGL)
> **Last Updated:** 2026-12-28

---

## 1. Design Principles

1. **Calm Engineering Authority:** Deep navy surfaces, crisp ice-white typography, and restrained Cool Sky Blue accents—no neon rainbow clutter, no purple tint, no harsh glare.
2. **Spatial Clarity Over Gimmicks:** Generous breathing room inside cards, tighter vertical spacing between sections, zero text-over-canvas collisions, and zero cramped mobile stacks.
3. **High-Craft Kinetic Atmosphere (Zero Bloat):** Flowing animated backgrounds, drifting particles, cursor-reactive spotlight cards, animated SVG architecture diagrams, floating halo-lit tech icons, and a lightweight 5KB interactive dotted globe (`cobe`) pinned to Noida, India — all running smoothly at 60fps with **zero** heavy GLTF loading screens (`6.78%` delay).
4. **Honest Contrast:** Every text/background pair meets WCAG AA (**≥ 4.5:1** for body copy, **≥ 3:1** for large display text and UI controls).

---

## 1.5 Motion, Atmosphere & Interactive Effects Spec

> Added after re-inspecting `amnakhan1323.github.io/Portfolio/` — delivers the full futuristic energy & depth in Ajayveer's Navy + Cool Sky Blue brand using lightweight Next.js + Framer Motion + Canvas 2D + `cobe` (no stack switch required).

| Layer / Feature | Implementation | Where Used | Perf / Safety Rule |
| --- | --- | --- | --- |
| **Flowing Topographic Wave & Aurora Canvas** | GPU-light `Canvas 2D` drifting contour lines + faint sky-blue nebula mesh + subtle micro-particles reacting gently to pointer | Hero background | Fixed `pointer-events-none`, pauses off-tab, respects `prefers-reduced-motion` |
| **Animated Starfield Canvas** | Smooth drifting ice-white & sky-blue twinkling starfield | `#achievements` bottom → `#contact` backdrop | Lightweight `Canvas 2D` (zero heavy Three.js scene) |
| **Interactive Hero Showcase Hub** | Floating, gently levitating 3D-tilt glassmorphic card (`rotateX`/`rotateY` cursor tracking + radial spotlight border) with soft sky-blue nebula glow & animated pulsing status rings | Hero right column (stacks cleanly below on mobile/tablet) | **Zero text/stat overlap** at `1440px`, `768–1024px`, `390px` |
| **Kinetic Headline & CTAs** | Animated shifting gradient (`#60A5FA → #93C5FD → #E2E8F0`) on `"Ajayveer Singh"`, pulsing green availability dot, shimmering button hover sweep, bouncing scroll-mouse cue | Hero & Primary CTAs | Pure CSS GPU-composited (`background-position` / `transform`) |
| **Sliding Navbar Indicator** | `Framer Motion` `layoutId` smooth gliding sky-blue underline following active scroll-spy section | Sticky top navbar | `60fps` transform animation |
| **Looping Animated SVG Diagrams** | Live animated vector flows (`REQUEST → API → DB` moving packets, `SQLITE WAL SYNC` pulse, `PROMPT → GEMINI → 1080×1920 MP4` timeline) | `#about` 3 pillars + `TeachScene AI` & `Marry Mint` previews | Pure SVG/CSS (`transform`/`stroke-dashoffset`), zero JS runtime drag |
| **Glassmorphic Spotlight Cards** | Radial cursor-tracking sky-blue border/surface spotlight + subtle hover lift (`-4px`) | `#about`, `#experience`, `#projects`, `#achievements` | Pure CSS variables updated on `onPointerMove` (desktop only) |
| **Floating Halo Tech Icons** | Glass icon tiles with soft sky-blue ambient halo + dark floor-shadow ellipse + gentle hover float | `#tech` grid + edge-faded continuous CSS marquee | Marquee pauses on hover; static wrap on reduced motion |
| **Interactive 3D Dotted Globe (`cobe`)** | ~5KB gzipped interactive rotatable WebGL globe glowing in Cool Sky Blue with a pinned glowing marker at **Noida, India (`28.5355° N, 77.3910° E`)** | `#contact` visual accent beside/under info card | Instant load (no GLTF download!), lazy-mounted below the fold |
| **Scroll Choreography** | `Framer Motion` staggered reveals using `viewport={{ once: true, amount: "some" }}` + subtle scroll-linked parallax + top `scaleX` gradient progress bar | All sections | **Never stuck at `opacity: 0`** on short/edge viewports |

---

## 2. Color Tokens (Dark-Only Core Palette)

### Surface & Background Scale
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#0B1220` | Primary page background (Deep Midnight Navy) |
| `--bg-surface` | `#0F172A` | Elevated bands, navbar scrolled glass base, footer base |
| `--bg-card` | `#111C33` | Primary card surfaces (Projects, Tech container, Contact, Modals) |
| `--bg-card-hover` | `#162442` | Hover elevation on interactive cards & pills |
| `--bg-inset` | `#09101D` | Code/preview frame insets, form inputs, recessed icon wells |

### Brand Accent Scale
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--accent-primary` | `#60A5FA` | Cool Sky Blue — primary CTAs, active tabs, icons, progress bar, focus rings |
| `--accent-hover` | `#3B82F6` | Solid button hover state (paired with deep navy `#0B1220` or white text — verify contrast below) |
| `--accent-soft` | `#93C5FD` | Ice-blue highlights, gradient end stop, subtle hover links |
| `--accent-muted` | `rgba(96, 165, 250, 0.14)` | Tag pill fills, active nav backgrounds, subtle icon badges |
| `--accent-border` | `rgba(96, 165, 250, 0.30)` | Hover borders, active filter pill outlines |
| `--accent-glow` | `rgba(96, 165, 250, 0.16)` | Restrained ambient radial glow behind hero card (blur only, no harsh ring) |

### Text Scale (Contrast Verified Against `#0B1220` / `#111C33`)
| Token | Hex / Value | Approx. Contrast on `#111C33` | Usage |
| --- | --- | --- | --- |
| `--text-primary` | `#F8FAFC` | ~16.5:1 | `h1`–`h3` headings, active nav, key values |
| `--text-ice` | `#E2E8F0` | ~13.7:1 | Primary body text, card copy, buttons |
| `--text-secondary` | `#94A3B8` | ~6.0:1 | Subtitles, eyebrow labels, dates, secondary links |
| `--text-muted` | `#64748B` | ~3.6:1 (use sparingly: dividers/icons/placeholders only; bump input placeholders to `#7C8EA6` if needed) | Hairline metadata, disabled states |

### Border & Semantic Tokens
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--border-subtle` | `rgba(148, 163, 184, 0.14)` | Default card edges, navbar divider, timeline rail |
| `--border-default` | `rgba(148, 163, 184, 0.24)` | Inputs, outlined buttons, modal shell |
| `--status-available` | `#34D399` | Tiny pulsing/static dot inside Hero availability pill |
| `--status-warning` | `#FBBF24` | Form validation notice (if needed) |
| `--status-error` | `#F87171` | Form error feedback |

> **Button Text Contrast Rule:** On `#60A5FA` (Cool Sky Blue) solid buttons, use **deep navy text `#0B1220`** (~6.7:1 contrast — crisp and sharp!) rather than pure white (~2.5:1). For white text solid buttons, use `#2563EB` or darker.

### Signature Gradient
- **Progress Bar & Section Underline:** `linear-gradient(90deg, #60A5FA 0%, #93C5FD 60%, #E2E8F0 100%)`
- **Hero Ambient Backdrop:** Two subtle radial gradients (`rgba(96, 165, 250, 0.10)` top-right and `rgba(30, 58, 138, 0.20)` bottom-left) layered over `#0B1220`.
- **Topographic Wireframe Waves:** Inline SVG stroke lines using `#60A5FA` at `0.06–0.12` opacity along top-right / hero edges, `pointer-events: none`, `aria-hidden="true"`.

---

## 3. Typography

### Font Pairing (via `next/font/google`, zero layout shift)
- **Headings / Display:** `Space Grotesk` (weights `500`, `600`, `700`) — geometric, modern engineering tone.
- **Body / UI:** `Inter` (weights `400`, `500`, `600`) — crisp legibility across dense card summaries & mobile screens.
- **Code / Metadata / Monospace:** `JetBrains Mono` (weights `400`, `500`) — eyebrows, version badges (`v1.0.0`), hero developer card, dates, tech marquee accents.

*(Fallback alternative if single-family minimalism is preferred: `Inter` + `JetBrains Mono`.)*

### Type Scale (Fluid `clamp()` for Smooth Scaling)
| Role | Desktop (`1440px`) | Tablet (`768px`) | Mobile (`390px`) | Line Height / Tracking |
| --- | --- | --- | --- | --- |
| **Hero `h1`** | `56px`–`60px` | `44px` | `36px` | `1.08` / `-0.03em` |
| **Section `h2`** | `38px`–`42px` | `34px` | `28px` | `1.15` / `-0.025em` |
| **Card Title `h3`** | `20px`–`22px` | `20px` | `18px` | `1.28` / `-0.015em` |
| **Section Eyebrow** | `12px` mono | `12px` | `11px` | `1.2` / `0.18em`, uppercase |
| **Body Large (Intro)** | `17px`–`18px` | `16px` | `15px` | `1.65` / `0` |
| **Body Regular** | `15px` | `15px` | `14px` | `1.6` / `0` |
| **Tag / Pill / Meta** | `12px`–`13px` | `12px` | `12px` | `1.2` / `0.01em` |

### Section Header Pattern (Signature Rhythm)
```text
EYEBROW LABEL                  (12px JetBrains Mono, uppercase, tracked, #60A5FA or #94A3B8)
Section Title.                 (38–42px Space Grotesk Bold, #F8FAFC, crisp period accent in #60A5FA)
━━━━━━━━                       (56px × 3px rounded gradient bar: #60A5FA → #E2E8F0)
Optional 1-line subtitle       (max-width 60ch, #94A3B8)
```

---

## 4. Layout, Spacing & Grid System

### Container & Breakpoints
| Breakpoint | Width | Max Container | Side Padding | Navbar |
| --- | --- | --- | --- | --- |
| **Mobile** | `390px` (≤ 767px) | `100%` | `20px` (`px-5`) | Logo + `44×44` menu button |
| **Tablet** | `768px – 1024px` | `100%` | `32px` (`px-8`) | Logo + links (at `lg`/1024px) or clean drawer (at `768px` so zero wrapping) |
| **Desktop** | `1440px` (≥ 1025px) | `1200px` (`max-w-6xl` / `75rem`) | `40px` (`px-10`) | Full links + `Resume ↓` + `GitHub ↗` pills |

### Vertical Rhythm (Tighter Than Reference)
- **Navbar height:** `68px` desktop, `64px` mobile (sticky, frosted `#0B1220/85` + `backdrop-blur-md` + `1px` bottom border once scrolled).
- **Scroll-progress bar:** Fixed `top: 0`, height `3px`, full viewport width scale transform (`transform-origin: left`), `z-50`.
- **Section vertical padding:**
  - Mobile: `64px` (`py-16`)
  - Tablet: `80px` (`py-20`)
  - Desktop: `96px` (`py-24`) — tightened from typical sprawling `128px–160px` gaps so sections feel cohesive.
- **Section header → content gap:** `36px` mobile, `44px` desktop.
- **Grid gutters:** `20px` mobile, `24px` tablet/desktop (`gap-6`).

### Section Grid Behavior Across Viewports
| Section | Mobile (`390px`) | Tablet (`768–1024px`) | Desktop (`1440px`) |
| --- | --- | --- | --- |
| **Hero** | 1-col stack (text → CTAs → visual card) | 1-col or compact 12-col (`7/5` at `lg`) | 2-col (`grid-cols-12`: left `7`, right `5`, `items-center`) |
| **Engineering Pillars** | 1-col | 2-col (3rd spans cleanly or balanced) | 3-col equal height (`items-stretch`) |
| **Experience Timeline** | Single left-rail track | Single left-rail track (wider card) | Left-rail track with date rail on left (`grid-cols-[180px_1fr]`) |
| **Technologies Grid** | 3-col icons (compact) | 5-col / categorized 2-col rows | Categorized 3-column or clean 7-col icon card grid |
| **Projects Grid** | 1-col | **2-col** (if 3 cards: featured card can span `col-span-2` or clean balanced pair) | **3-col** equal height with `mt-auto` footer alignment |
| **Achievements & Education** | 1-col | **2-col** | **2-col** (left: shipped proof cards; right: Education + highlight slot) |
| **Contact** | 1-col (info → form) | **2-col** (`5/7` or `1/1`) | **2-col** (`5/7` split) |
| **Footer** | Stacked centered/left | 2-row compact | 2-row compact |

---

## 5. Component Specifications

### Radius & Elevation
- **Cards:** `rounded-2xl` (`16px`), `1px solid var(--border-subtle)`, background `--bg-card`. Hover: border brightens to `--accent-border`, subtle `-2px` Y-lift (`duration-200`).
- **Buttons / CTAs:** `rounded-full` (`9999px`) for navbar & hero pills; `rounded-xl` (`12px`) for form submit & modal controls. Minimum touch target: **`44px` height** on mobile.
- **Tech / Stack Pills:** `rounded-full` or `rounded-md` (`6px`), `px-2.5 py-1`, `12px` mono/medium, `--accent-muted` fill + `rgba(96,165,250,0.18)` border.
- **Modals:** `rounded-2xl`, `max-w-4xl`, `max-h-[90vh] overflow-y-auto`, backdrop `bg-[#050A14]/80 backdrop-blur-sm`.

### Buttons
- **Primary Pill:** Background `#60A5FA`, text `#0B1220` (`font-semibold`), hover `#93C5FD` / subtle lift.
- **Secondary Outlined Pill:** Transparent / `#111C33` fill, `1px solid var(--border-default)`, text `#E2E8F0`, hover border `#60A5FA` + subtle tint.
- **Ghost Icon Button:** `40×40px` (`44×44px` on mobile) circular button, subtle border, ice-white icon → `#60A5FA` on hover.

### Project Cards & Media Framing
- Media container strictly `aspect-[16/10]` with `overflow-hidden bg-[#09101D]` and `rounded-t-2xl` (or inset framed `rounded-xl`).
- **PulseBalance (portrait phone slides `01-hero.png`–`07-diagrams.png`):** Frame inside a crisp subtle navy gradient pedestal (`object-contain` or paired twin-slide composition) so **zero text inside the app screenshot gets cropped awkwardly!**
- **TeachScene AI / Marry Mint (pending screenshots):** Clean, unique SVG/UI architectural header mocks representing their actual workflows (video storyboard timeline vs. wedding role/RSVP board) — clearly styled in each project's real vibe while staying harmonious with the Deep Navy portfolio shell.
- Card action footer pinned with `mt-auto` so all buttons align on the exact same horizontal baseline across columns.

---

## 6. Anti-Overlap & Responsive Guardrails (Mandatory Checklist)

Every section and component MUST pass these checks during Code Review & Manual Testing:

1. **Zero Absolute-Text-Over-Visual Collisions:** Never layer hero stats, CTAs, or social icons over complex illustrations or screenshots. Keep text and visual in separate CSS Grid cells.
2. **No Fixed Heights on Text Containers:** Never set `h-[280px]` or `h-screen` with `overflow-hidden` on content sections. Use `min-h-[...]` and generous padding so long headlines, mobile font scaling, or tablet widths never clip.
3. **Scroll Offset for Anchor Links:** Set `scroll-margin-top: 84px` (`scroll-mt-20` / `scroll-mt-24`) on every `#section` so sticky navbar never covers the section eyebrow or title when jumping via nav links.
4. **Prevent Horizontal Overflow:** `overflow-x: clip` (preferred over `hidden` so `position: sticky` still works!) on the page wrapper; test `document.documentElement.scrollWidth <= window.innerWidth` at `390px`, `768px`, `1024px`, and `1440px`.
5. **Header Wrap Protection:** Keep nav link text `whitespace-nowrap` and switch cleanly to the mobile drawer before links ever wrap onto 2 lines or collide with the brand mark.
6. **Card Baseline Alignment:** Use `flex flex-col h-full` on grid cards and `mt-auto` on CTA/link footers.
7. **Hero Viewport Fit:** On `1440×900`, the entire Hero (headline, tagline, CTAs, socials, AND right snapshot card) fits comfortably above the fold with clear bottom breathing room—no forced cramped `h-screen` clipping on short laptops (`1366×768`).
8. **Image Loading Safety:** Use `next/image` (or explicit `width`/`height` + `aspect-*` containers) on every image so CLS stays near `0.00`.
9. **Never Hide Content on Scroll Failure:** Entrance animations must never leave sections stuck at `opacity: 0` if IntersectionObserver hasn't fired; favor fast CSS transforms or safe initial states.
10. **Reduced Motion:** Wrap marquee, smooth scroll, and reveal transitions in `@media (prefers-reduced-motion: reduce)` fallbacks.

---

## 7. Accessibility & Interaction States

- **Keyboard Navigation:** Full Tab order through navbar, skip-to-content link, filter tabs, project cards, modal close button, and contact form.
- **Focus Ring:** `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1220]`.
- **Modal Traps:** Lock body scroll while case-study modal is open; restore focus to the triggering card button on close; close on `Escape` and backdrop click.
- **Copy Email Feedback:** Instant visual state toggle (`Copy` → `Copied! ✓`) plus `aria-live="polite"` announcement.
