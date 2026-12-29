export interface SkillGroup {
  id: string;
  label: string;
  items: { name: string; key: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: [
      { name: "TypeScript", key: "typescript" },
      { name: "JavaScript (ES6+)", key: "javascript" },
      { name: "Python", key: "python" },
      { name: "Java (DSA)", key: "java" },
      { name: "SQL", key: "sql" },
      { name: "C", key: "c" },
      { name: "C++", key: "cpp" },
    ],
  },
  {
    id: "web-mobile",
    label: "Web & Mobile",
    items: [
      { name: "React.js", key: "react" },
      { name: "Next.js", key: "nextjs" },
      { name: "React Native (Expo)", key: "expo" },
      { name: "Node.js", key: "nodejs" },
      { name: "Express.js", key: "express" },
      { name: "Tailwind CSS", key: "tailwind" },
    ],
  },
  {
    id: "data-ai-cloud",
    label: "Data, AI & Cloud",
    items: [
      { name: "MongoDB", key: "mongodb" },
      { name: "SQLite", key: "sqlite" },
      { name: "REST APIs", key: "api" },
      { name: "Google Gemini", key: "gemini" },
      { name: "Docker", key: "docker" },
      { name: "AWS S3", key: "aws" },
      { name: "Vercel", key: "vercel" },
      { name: "Git", key: "git" },
    ],
  },
];

export const TECH_MARQUEE = [
  "Full-Stack Architecture",
  "TypeScript",
  "SQLite WAL",
  "Next.js 16",
  "React Native",
  "Expo SDK 58",
  "Google Gemini",
  "Remotion",
  "REST APIs",
  "AWS S3",
  "Zustand",
  "EAS Build",
  "Docker",
  "GitHub Actions",
];
