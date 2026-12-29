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
    "Full-Stack & Mobile Developer | Machine Learning | Artificial Intelligence | Building Web, Mobile & AI Apps",
  shortHeadline: "Full-Stack & Mobile Developer • AI & Machine Learning",
  tagline: "Full-Stack • Mobile • AI",
  heroIntro:
    "I engineer responsive web platforms, Android mobile apps, and AI-powered video workflows built for reliability, clean UX, and real-world speed.",
  overviewBio:
    "I like shipping complete, end-to-end products—from database schemas and cloud storage to polished UI, real-device testing, and automated test suites. Whether building a zero-login offline Android engine or a full-stack Next.js workspace, I focus on predictable state, crisp UX, and minimal bloat.",
  email: "ajayveersingh901@gmail.com",
  // Set to your Google Drive direct-download URL when ready:
  // https://drive.google.com/uc?export=download&id=YOUR_FILE_ID
  resumeUrl: "",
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
      "Native-grade Android apps engineered for smooth UX, reliable local SQLite persistence, and exact background timers.",
    tags: ["React Native", "Expo", "SQLite WAL"],
  },
  {
    id: "ai",
    title: "AI & Media Pipelines",
    description:
      "Prompt-to-video pipelines combining Gemini scripting, neural voice narration, synchronized captions, and MP4 rendering.",
    tags: ["Google Gemini", "Remotion", "AWS S3"],
  },
] as const;
