# Design System — Ajayveer Singh Developer Portfolio

> **Status:** v2.0 — Deep Midnight Navy & Cool Sky Blue Brand System
> **Inspiration:** LinkedIn Banner Palette + clean structural rhythm (zero purple, zero heavy GLTF)
> **Last Updated:** 2027-01-02

---

## 1. Design Principles

1. **Calm Engineering Authority:** Deep navy surfaces, crisp ice-white typography, and restrained Cool Sky Blue accents—zero neon clutter, zero purple tint, zero glare.
2. **Spatial Clarity Over Gimmicks:** Generous breathing room inside cards, balanced `2×2` project grids, zero text-over-canvas collisions, and zero cramped mobile stacks.
3. **High-Craft Kinetic Atmosphere (Zero Bloat):** Flowing animated Canvas 2D waves & starfield, cursor-reactive spotlight cards, animated SVG architecture diagrams, floating halo-lit tech icons, smooth cycling role subtitle, and a ~5KB interactive dotted globe (`cobe`) pinned to Noida, India.
4. **Honest Proof Visuals:** Real compressed `.jpg` screenshots for shipped mobile UI (`PulseBalance`), crisp 9:16 workflow mock for `TeachScene AI`, and **clean architecture/milestone cards** for active builds (`Orvio Player`) instead of fake decorative UI.
5. **Contrast First:** Every text/background pair meets WCAG AA (**≥ 4.5:1** body copy, **≥ 3:1** display text & controls).

---

## 1.5 Motion, Atmosphere & Interactive Effects Spec

| Layer / Feature | Implementation | Where Used | Perf / Safety Rule |
| --- | --- | --- | --- |
| **Flowing Topographic Wave & Aurora Canvas** | GPU-light `Canvas 2D` contour lines + subtle sky-blue nebula mesh + pointer-reactive constellation particles | Hero background | `pointer-events-none`, pauses off-tab, respects `prefers-reduced-motion` |
| **Smooth Cycling Role Subtitle** | `AnimatePresence mode="wait"` fading/sliding through 4 verified roles | Hero left column | Fixed `min-h` prevents layout shift & mid-word clipping; static headline on reduced motion |
| **Interactive Hero Showcase Hub (`4/4 Public`)** | Levitating 3D-tilt glassmorphic card (`rotateX`/`rotateY` pointer tracking + spotlight border) listing all 4 public repos | Hero right column | Zero overlap at `1440px`, `768–1024px`, `390px` |
| **Interactive Workflow Proof Tabs** | Clickable 5-step `tablist` (`Docs & Design` → `Ship & Maintain`) with smooth `AnimatePresence` proof reveal | `#now` section | Keyboard accessible (`role="tab"`), zero fixed clipping |
| **Animated Starfield Canvas** | Twinkling ice-white & sky-blue stars + occasional shooting star | `#achievements` → `#contact` → Footer | Lightweight `Canvas 2D` |
| **Sliding Navbar & Filter Indicators** | `Framer Motion` `layoutId` smooth gliding sky-blue underline & filter pill | Navbar & `#projects` | 60fps transform animation |
| **Looping Animated SVG Diagrams** | Live vector flows (`REQUEST → API → DB`, `SQLITE · TIMER LOOP`, `PROMPT → 9:16 REEL MP4`) | `#about` 3 pillars + `TeachScene AI` / `Marry Mint` | Pure SVG/CSS |
| **Pure CSS Equalizer Bars** | `@keyframes eq-bar` (`animate-eq-bar`) | Hero Hub footer | Always renders reliably even with reduced motion guardrails |
| **Floating Halo Tech Icons** | Glass icon tiles with ambient color halo + floor shadow + click-to-trace cross-ref | `#tech` grid + continuous CSS marquee | Marquee pauses on hover; static wrap on reduced motion |
| **Interactive 3D Dotted Globe (`cobe`)** | ~5KB rotatable WebGL globe (`dpr = 2`, `mix-blend-screen`) pinned to Noida, India (`28.5355° N, 77.3910° E`) | `#contact` | Lazy-mounted below the fold, zero GLTF |
| **Scroll Choreography** | `Framer Motion` reveals with `viewport={{ once: true, amount: "some" }}` + `scaleX` top progress bar | All sections | Never stuck at `opacity: 0` |

---

## 2. Color Tokens (Dark-Only Core Palette)

### Surface & Background Scale
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#0B1220` | Primary page background (Deep Midnight Navy) |
| `--bg-surface` | `#0F172A` | Elevated bands, navbar glass base, footer base |
| `--bg-card` | `#111C33` | Primary card surfaces (Projects, Now, Tech, Contact, Modals) |
| `--bg-card-hover` | `#162442` | Hover elevation on interactive cards & pills |
| `--bg-inset` | `#09101D` | Preview insets, inputs, recessed proof panels |

### Brand Accent Scale
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--accent-primary` | `#60A5FA` | Cool Sky Blue — primary CTAs, active tabs, icons, progress bar, focus rings |
| `--accent-hover` | `#93C5FD` | Soft blue hover state & highlights |
| `--accent-deep` | `#3B82F6` | Deep gradient stop & globe accents |
| `--accent-muted` | `rgba(96, 165, 250, 0.14)` | Tag pill fills, active badges |
| `--accent-border` | `rgba(96, 165, 250, 0.34)` | Hover borders, active tab outlines |

### Text & Semantic Tokens
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--text-primary` | `#F8FAFC` | Headings, active nav, key values |
| `--text-ice` | `#E2E8F0` | Primary body text, buttons |
| `--text-secondary` | `#94A3B8` | Subtitles, dates, secondary copy |
| `--text-muted` | `#7C8EA6` | Input placeholders & subtle metadata |
| `--status-available` | `#34D399` | Live / shipped / available indicators |
| `--status-warning` | `#FBBF24` | Validation warnings |
| `--status-error` | `#F87171` | Error feedback |

> **Button Contrast Rule:** On solid `#60A5FA` buttons, always use deep navy text **`#0B1220`** (~6.7:1 contrast).

---

## 3. Typography

- **Headings / Display:** `Space Grotesk` (`500`, `600`, `700`)
- **Body / UI:** `Inter` (`400`, `500`, `600`)
- **Code / Eyebrows / Metadata:** `JetBrains Mono` (`400`, `500`)

### Section Header Rhythm
```text
EYEBROW LABEL                  (11–12px JetBrains Mono, uppercase, tracked, #60A5FA)
Section Title.                 (28–42px Space Grotesk Bold, #F8FAFC)
━━━━━━━━                       (56px × 3px rounded gradient bar: #60A5FA → #93C5FD → #E2E8F0)
Optional 1–2 line subtitle     (max-width 60ch, #94A3B8)
```

---

## 4. Layout, Spacing & Responsive Grids

| Section | Mobile (`390px`) | Tablet (`768–1024px`) | Desktop (`1440px`) |
| --- | --- | --- | --- |
| **Navbar** | Logo + `44×44` menu button | Drawer (tablet `< lg`) | Full 7 links + `⌘K` + `GitHub ↗` |
| **Hero** | 1-col stack | 1-col stack (`7/5` at `lg`) | 2-col (`7 / 5`, `items-center`) |
| **Overview Pillars (`#about`)** | 1-col | 2-col (3rd balanced span) | 3-col equal height |
| **How I Work & Now (`#now`)** | 1-col (2-col workflow tabs) | 1-col (5-col workflow tabs) | 2-col (`7 / 5`: Workflow + Currently Building) |
| **Experience (`#experience`)** | Left-rail track | Left-rail track | Date rail (`180px`) + glowing spine + card |
| **Technologies (`#tech`)** | 3-col icons | 4–6-col icons | Single-row desktop bands (`lg:grid-cols-8` for 8/6, `lg:grid-cols-9` for 9) |
| **Projects (`#projects`)** | 1-col | **2-col (`2×2`)** | **2-col (`2×2`)** equal height with `mt-auto` aligned footers |
| **Achievements & Education** | 1-col | 2-col | 2-col |
| **Contact (`#contact`)** | 1-col | 2-col | 2-col (`5 / 7` split) |
| **Footer** | Stacked compact | 2-row compact | 2-row compact |

---

## 5. Anti-Overlap & Accessibility Guardrails

1. **Zero text-over-complex-visual collisions:** Text and showcase cards sit in separate CSS Grid cells.
2. **No fixed heights clipping wrapped text:** Always use `min-h-[...]` (including the Hero cycling role subtitle).
3. **Anchor scroll offset:** `scroll-mt-24` on every `#section` so sticky navbar never overlaps headings.
4. **Zero horizontal overflow:** `overflow-x: clip` on `body`; verified at `390px`, `768px`, `1024px`, and `1440px`.
5. **No `backdrop-filter` fixed-element trap:** Overlays/palettes/portals render outside `<header>`.
6. **Card baseline alignment:** `flex h-full flex-col` + `mt-auto` on CTA footers.
7. **Reduced motion safe:** `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)` fallbacks.
8. **Accessible focus & keyboard:** Visible `#60A5FA` focus rings, `role="tablist"`/`tab`/`tabpanel`, `Escape` close & focus restore on modals and `⌘K` palette.
