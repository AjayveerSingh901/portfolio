export interface SocialLink {
  id: "github" | "linkedin" | "x" | "email";
  label: string;
  handle: string;
  href: string;
}

export const PROFILE = {
  name: "Ajayveer Singh",
  shortName: "Ajayveer",
  location: "Noida, Uttar Pradesh, India",
  shortLocation: "Noida, India",
  availability: "OPEN TO OPPORTUNITIES",
  headline:
    "Full-Stack, Mobile & AI Engineer | Next.js, React Native, Kotlin & GenAI",
  shortHeadline: "Full-Stack, Mobile & AI Engineer",
  tagline: "Full-Stack • Mobile • AI",
  heroIntro:
    "I engineer responsive web platforms, Android & Kotlin Multiplatform apps, and AI-powered media workflows built for reliability, clean UX, and real-world speed.",
  overviewBio:
    "I like shipping complete, end-to-end products—from database schemas and cloud storage to polished UI, real-device testing, and automated test suites. Whether building a local SQLite mobile engine, a Kotlin Multiplatform player, or a full-stack Next.js workspace, I focus on predictable state, crisp UX, and minimal bloat.",
  buildPhilosophy:
    "I build in the open — starting from clear specs, reviewing edge cases, testing on real devices, and shipping clean code.",
  email: "ajayveersingh901@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1tGIPrZA6IMqACCAU0Bwrk1S-O1xQoM32/view?usp=drivesdk",
  siteUrl: "https://ajayveersingh901.github.io/portfolio/",
  coordinates: {
    lat: 28.5355,
    lng: 77.391,
    label: "Noida, India",
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@AjayveerSingh901",
      href: "https://github.com/AjayveerSingh901",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "ajayveersingh901",
      href: "https://www.linkedin.com/in/ajayveersingh901/",
    },
    {
      id: "x",
      label: "X (Twitter)",
      handle: "@darkspecterK",
      href: "https://x.com/darkspecterK",
    },
    {
      id: "email",
      label: "Email",
      handle: "ajayveersingh901@gmail.com",
      href: "mailto:ajayveersingh901@gmail.com",
    },
  ] as SocialLink[],
} as const;

export const CYCLING_ROLES = [
  "Full-Stack Web Developer",
  "Mobile Developer · React Native & Kotlin",
  "AI Engineer · GenAI & RAG",
  "Full-Stack Engineer · Next.js & Node.js",
] as const;

export interface WorkflowStep {
  id: string;
  step: string;
  title: string;
  summary: string;
  proof: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: "docs",
    step: "01",
    title: "Docs & Design",
    summary: "Specs, data models, and UI tokens before code.",
    proof:
      "PulseBalance DB schema docs and Orvio Player's Stitch UI suite & design token sync (Step 1.1) were locked before implementation.",
  },
  {
    id: "build",
    step: "02",
    title: "Build",
    summary: "Focused vertical slices with typed contracts.",
    proof:
      "Orvio Player progressed cleanly from KMP skeleton (1.2) to PlayerEngine contract (1.3), Room KMP v1 (2.1), and MediaStore scanner (2.3).",
  },
  {
    id: "review",
    step: "03",
    title: "Code Review",
    summary: "Audit edge cases, security, and clarity.",
    proof:
      "Every portfolio phase and PulseBalance update goes through diff audits checking accessibility, reduced motion, SQLite migrations, and dead code.",
  },
  {
    id: "test",
    step: "04",
    title: "Real-Device Test",
    summary: "Automated checks plus real screens & phones.",
    proof:
      "53/53 passing unit tests in PulseBalance (node:test), real Android APK verification, and manual QA at 1440px, 768px, and 390px.",
  },
  {
    id: "ship",
    step: "05",
    title: "Ship & Maintain",
    summary: "CI pipelines, versioned releases, public logs.",
    proof:
      "Automated GitHub Actions deploys for portfolio & Marry Mint, plus versioned v1.0.0 APK releases and updated changelogs in the open.",
  },
];

export interface NowItem {
  id: string;
  title: string;
  status: string;
  tone: "active" | "shipped" | "next";
  detail: string;
  href?: string;
}

export const NOW_ITEMS: NowItem[] = [
  {
    id: "orvio-now",
    title: "Orvio Player",
    status: "Active · Step 2.3",
    tone: "active",
    detail:
      "Building a Kotlin Multiplatform video & music player — MediaStore scanner, runtime media permissions, and Room KMP schema v1 complete.",
    href: "https://github.com/AjayveerSingh901/OrvioPlayer",
  },
  {
    id: "pulsebalance-now",
    title: "PulseBalance",
    status: "v1.0.0 · Updating",
    tone: "shipped",
    detail:
      "Refreshed with 244 exercises, 488 offline diagrams, 8 Collections, 36 routines, DB v7, and 53/53 passing unit tests. Play Store .aab next.",
    href: "https://github.com/AjayveerSingh901/pulsebalance",
  },
  {
    id: "marrymint-now",
    title: "Marry Mint",
    status: "Live · Updating",
    tone: "active",
    detail:
      "Continuously improving the live Indian wedding planning workspace — refining RBAC workflows, guest RSVP links, and S3 gallery tooling.",
    href: "https://marrymint.site",
  },
  {
    id: "rag-now",
    title: "RAG & GenAI Systems",
    status: "Next Focus",
    tone: "next",
    detail:
      "Focusing on chunking, embeddings, Qdrant vector search, hybrid retrieval (BM25 + RRF), structured outputs, and tool calling / MCP beyond Gemini media pipelines.",
  },
];

export const ENGINEERING_PILLARS = [
  {
    id: "fullstack",
    title: "Full-Stack Web",
    description:
      "End-to-end web apps with secure database-backed auth, role-based workspaces, REST APIs, and S3 cloud storage.",
    tags: ["Next.js 16", "TypeScript", "MongoDB"],
  },
  {
    id: "mobile",
    title: "Mobile Engineering",
    description:
      "Android and Kotlin Multiplatform apps built for smooth UX, reliable local SQLite/Room persistence, and exact background timers.",
    tags: ["React Native", "Kotlin KMP", "SQLite WAL"],
  },
  {
    id: "ai",
    title: "AI & Media Pipelines",
    description:
      "Prompt-to-video pipelines combining Gemini scripting, neural voice narration, synchronized captions, and MP4 rendering.",
    tags: ["Google Gemini", "Remotion", "AWS S3"],
  },
] as const;
