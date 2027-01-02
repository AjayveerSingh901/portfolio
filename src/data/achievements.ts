export interface AchievementItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  href?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "pulsebalance-shipped",
    title: "PulseBalance v1.0.0 Shipped",
    badge: "53/53 Tests",
    description:
      "Released a free, ad-free, zero-login Android workout tracker with 488 offline diagrams, 244 exercises, 36 routines, DB v7, and AlarmManager timers.",
    href: "https://github.com/AjayveerSingh901/pulsebalance/releases/tag/v1.0.0",
  },
  {
    id: "teachscene-live",
    title: "TeachScene AI Live Pipeline",
    badge: "1080×1920 MP4",
    description:
      "Engineered an end-to-end prompt-to-explainer studio with Gemini planning, Kokoro/Azure narration, Remotion encoding, and versioned S3 delivery.",
    href: "https://teach-scene-ai.vercel.app/",
  },
  {
    id: "marrymint-live",
    title: "Marry Mint Production Workspace",
    badge: "Next.js 16",
    description:
      "Shipped a multi-module wedding workspace with Argon2id database sessions, no-account RSVP links, S3 photo sharing, and GitHub Actions CI.",
    href: "https://marrymint.site",
  },
];

export const EDUCATION = {
  degree: "B.Sc. Computer Science",
  institution: "MJPRU, Bareilly",
  dateRange: "Jul 2021 – Jul 2024",
  grade: "Grade A",
  level: "Undergraduate Degree",
} as const;
