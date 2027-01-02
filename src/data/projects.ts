export type ProjectCategory = "Mobile" | "AI" | "Full-Stack";

export interface ProjectSlide {
  src: string;
  label: string;
  caption: string;
}

export interface ProjectMilestone {
  step: string;
  label: string;
  done: boolean;
  current?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  timeline: string;
  updatedLabel: string;
  status: string;
  categories: ProjectCategory[];
  summary: string;
  highlights: string[];
  stack: string[];
  architectureNote: string;
  liveUrl?: string;
  repoUrl: string;
  apkUrl?: string;
  slides?: ProjectSlide[];
  milestones?: ProjectMilestone[];
  previewKind: "pulsebalance" | "teachscene" | "marrymint" | "orvio";
}

export const PROJECT_FILTERS = ["All", "Mobile", "AI", "Full-Stack"] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const PROJECTS: ProjectItem[] = [
  {
    id: "pulsebalance",
    title: "PulseBalance",
    subtitle: "Offline-First Android Workout Tracker",
    timeline: "Dec 2026 – Present",
    updatedLabel: "Updated Dec 2026",
    status: "v1.0.0 Shipped",
    categories: ["Mobile"],
    summary:
      "100% free, ad-free, zero-login Android workout tracker with 488 custom offline exercise diagrams, 8 body-area Collections, 36 routines, DB v7, and 53/53 passing unit tests.",
    highlights: [
      "488 custom offline Male & Female exercise diagrams (7.71 MB total) across 244 exercises",
      "8 body-area Collections and 36 guided starter routines with Edit Custom Routine & Edit Copy",
      "3 workout engines: Set & Rep Tracker, Guided Timer, and Session Logger",
      "Exact Android lock-screen rest timers powered by AlarmManager (alarmClock delivery)",
      "Local SQLite (WAL, v7) persistence with optional local Profile & Goals (zero BMI) and Zustand",
      "8-week SVG progress charts, cross-session PR recalculation, and local JSON backup & restore",
      "53/53 automated unit tests passing (node:test) on real-device verified builds",
    ],
    stack: [
      "React Native",
      "Expo SDK 58",
      "Expo Router",
      "TypeScript",
      "SQLite",
      "Zustand",
      "react-native-svg",
      "EAS Build",
    ],
    architectureNote: "100% Local · Zero Auth · Zero Ads · DB v7",
    liveUrl: "https://ajayveersingh901.github.io/pulsebalance/",
    repoUrl: "https://github.com/AjayveerSingh901/pulsebalance",
    apkUrl:
      "https://github.com/AjayveerSingh901/pulsebalance/releases/tag/v1.0.0",
    previewKind: "pulsebalance",
    slides: [
      {
        src: "/images/pulsebalance/01-hero.jpg",
        label: "Hero",
        caption: "PulseBalance v1.0.0 — zero-login, ad-free Android workout tracker",
      },
      {
        src: "/images/pulsebalance/02-library.jpg",
        label: "Library",
        caption: "244 exercises, 8 body-area Collections & 36 curated routines offline",
      },
      {
        src: "/images/pulsebalance/03-strength.jpg",
        label: "Strength",
        caption: "Set & Rep Tracker with warm-up sets and cross-session PR tracking",
      },
      {
        src: "/images/pulsebalance/04-timer.jpg",
        label: "Timer",
        caption: "Exact Android lock-screen rest timers via AlarmManager",
      },
      {
        src: "/images/pulsebalance/05-progress.jpg",
        label: "Progress",
        caption: "8-week SVG progress charts and recalculated personal records",
      },
      {
        src: "/images/pulsebalance/06-privacy.jpg",
        label: "Privacy",
        caption: "Local SQLite WAL v7 storage with one-tap JSON backup & restore",
      },
      {
        src: "/images/pulsebalance/07-diagrams.jpg",
        label: "Diagrams",
        caption: "488 custom offline Male & Female two-pose exercise illustrations",
      },
    ],
  },
  {
    id: "teachscene-ai",
    title: "TeachScene AI",
    subtitle: "AI-Powered Educational Video Creation Platform",
    timeline: "Jan 2026 – Present",
    updatedLabel: "Updated Dec 2026",
    status: "Live Studio",
    categories: ["AI", "Full-Stack"],
    summary:
      "Studio that turns any topic prompt into a narrated 1080×1920 vertical explainer MP4 with synchronized motion graphics, storyboard revisions, voice narration, and Reels publishing.",
    highlights: [
      "Prompt-to-storyboard studio converting topics into narrated 1080×1920 MP4 explainers",
      "Content planning & iterative scene revision workflow before approving final narration",
      "Synchronized voice narration engine supporting Kokoro AI, Azure Speech, and ElevenLabs",
      "In-browser video encoding paired with Remotion motion graphics and caption timing",
      "Account workspaces and Instagram Reels publishing review flow",
      "Private versioned AWS S3 media storage plus /api/v1/health, /ready & /live probes",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Node.js",
      "Remotion",
      "MongoDB Atlas",
      "SQLite",
      "Google Gemini",
      "Kokoro AI",
      "Azure Speech",
      "AWS S3",
      "Docker",
      "Vercel",
      "Render",
    ],
    architectureNote: "Atlas + SQLite · S3 Versioned · MP4 1080×1920",
    liveUrl: "https://teach-scene-ai.vercel.app/",
    repoUrl: "https://github.com/AjayveerSingh901/Teach-Scene-AI",
    previewKind: "teachscene",
  },
  {
    id: "marry-mint",
    title: "Marry Mint",
    subtitle: "Indian Wedding Planning Workspace",
    timeline: "Nov 2026 – Present",
    updatedLabel: "Updated Dec 2026",
    status: "Live · Actively Updating",
    categories: ["Full-Stack"],
    summary:
      "Shared role-based wedding workspace for couples & families featuring private no-account guest invitations, RSVP links, Argon2id sessions, and AWS S3 photo sharing.",
    highlights: [
      "Shared workspace organized across events, tasks, guests, team, expenses, vendors, gallery & livestream",
      "No-account private guest invitations and RSVP links for seamless family coordination",
      "Database-backed authentication with Argon2id hashing and 7-day HttpOnly sessions",
      "AWS S3 photo sharing with 1 GB per-wedding storage quota and staging lifecycle expiry",
      "Built on Next.js 16 App Router, MongoDB Atlas/Mongoose, and strict TypeScript",
      "Automated GitHub Actions CI running Biome linting, typechecks, tests & build checks",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB Atlas",
      "AWS S3",
      "Vercel",
    ],
    architectureNote: "RBAC · Argon2id · S3 1 GB Quota",
    liveUrl: "https://marrymint.site",
    repoUrl: "https://github.com/AjayveerSingh901/marry-mint",
    previewKind: "marrymint",
  },
  {
    id: "orvio-player",
    title: "Orvio Player",
    subtitle: "Kotlin Multiplatform Video & Music Player",
    timeline: "Dec 2026 – Present",
    updatedLabel: "Updated Jan 2027",
    status: "In Development · Step 2.3",
    categories: ["Mobile"],
    summary:
      "Cross-platform local video & music player built in Kotlin Multiplatform with shared core models, Room KMP schema v1, runtime media permissions, and a MediaStore scanner.",
    highlights: [
      "Phase 0 documentation & Step 1.1 Stitch UI suite with synced design tokens",
      "Android & Kotlin Multiplatform (KMP) skeleton split cleanly into androidApp and shared",
      "Shared core domain models and abstract PlayerEngine contract for playback decoupling",
      "Orvio theme and floating navigation dock completing Phase 1 foundation",
      "Room KMP setup with local database entities and schema v1 (Step 2.1)",
      "Runtime media permission flow (Step 2.2) and MediaStore local scanner (Step 2.3)",
    ],
    stack: ["Kotlin", "KMP", "Android", "Room KMP", "MediaStore", "Gradle"],
    architectureNote: "KMP Shared Core · Room v1 · MediaStore",
    repoUrl: "https://github.com/AjayveerSingh901/OrvioPlayer",
    previewKind: "orvio",
    milestones: [
      { step: "1.1", label: "Stitch UI suite & token sync", done: true },
      { step: "1.2", label: "Android & KMP skeleton", done: true },
      { step: "1.3", label: "Core models & PlayerEngine", done: true },
      { step: "1.5", label: "Theme & floating dock", done: true },
      { step: "2.1", label: "Room KMP entities & schema v1", done: true },
      { step: "2.2", label: "Runtime media permissions", done: true },
      {
        step: "2.3",
        label: "MediaStore local scanner",
        done: true,
        current: true,
      },
    ],
  },
];
