export type ProjectCategory = "Mobile" | "AI" | "Full-Stack";

export interface ProjectSlide {
  src: string;
  label: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  timeline: string;
  status: string;
  categories: ProjectCategory[];
  summary: string;
  highlights: string[];
  stack: string[];
  architectureNote: string;
  liveUrl: string;
  repoUrl: string;
  apkUrl?: string;
  slides?: ProjectSlide[];
  previewKind: "pulsebalance" | "teachscene" | "marrymint";
}

export const PROJECT_FILTERS = ["All", "Mobile", "AI", "Full-Stack"] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const PROJECTS: ProjectItem[] = [
  {
    id: "pulsebalance",
    title: "PulseBalance",
    subtitle: "Offline-First Android Workout Tracker",
    timeline: "Dec 2026 – Present",
    status: "v1.0.0 Shipped",
    categories: ["Mobile"],
    summary:
      "100% free, ad-free, zero-login Android workout tracker with 168 custom offline exercise diagrams, 3 workout engines, exact AlarmManager timers, SQLite WAL v5, and 43/43 passing unit tests.",
    highlights: [
      "168 custom offline Male & Female exercise diagrams across 84 exercises and 28 routines",
      "3 workout engines: Set & Rep Tracker, Guided Timer, and Session Logger",
      "Exact Android lock-screen rest timers powered by AlarmManager",
      "Local SQLite (WAL, v5) persistence paired with Zustand state management",
      "8-week SVG progress charts and cross-session PR recalculation",
      "Local JSON backup & restore with zero login, zero ads, and zero cloud tracking",
      "43/43 automated unit tests passing on real-device verified builds",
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
    architectureNote: "100% Local · Zero Auth · Zero Ads",
    liveUrl: "https://ajayveersingh901.github.io/pulsebalance/",
    repoUrl: "https://github.com/AjayveerSingh901/pulsebalance",
    apkUrl:
      "https://github.com/AjayveerSingh901/pulsebalance/releases/tag/v1.0.0",
    previewKind: "pulsebalance",
    slides: [
      {
        src: "/images/pulsebalance/01-hero.png",
        label: "Hero",
        caption: "PulseBalance v1.0.0 — zero-login, ad-free Android workout tracker",
      },
      {
        src: "/images/pulsebalance/02-library.png",
        label: "Library",
        caption: "84 exercises & 28 curated routines available completely offline",
      },
      {
        src: "/images/pulsebalance/03-strength.png",
        label: "Strength",
        caption: "Set & Rep Tracker with warm-up sets and cross-session PR tracking",
      },
      {
        src: "/images/pulsebalance/04-timer.png",
        label: "Timer",
        caption: "Exact Android lock-screen rest timers via AlarmManager",
      },
      {
        src: "/images/pulsebalance/05-progress.png",
        label: "Progress",
        caption: "8-week SVG progress charts and recalculated personal records",
      },
      {
        src: "/images/pulsebalance/06-privacy.png",
        label: "Privacy",
        caption: "Local SQLite WAL storage with one-tap JSON backup & restore",
      },
      {
        src: "/images/pulsebalance/07-diagrams.png",
        label: "Diagrams",
        caption: "168 custom offline Male & Female exercise illustrations",
      },
    ],
  },
  {
    id: "teachscene-ai",
    title: "TeachScene AI",
    subtitle: "AI-Powered Educational Video Creation Platform",
    timeline: "Jan 2026 – Present",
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
    timeline: "Nov 2026",
    status: "Live Product",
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
];
