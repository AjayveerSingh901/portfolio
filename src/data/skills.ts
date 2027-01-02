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
      { name: "Kotlin", key: "kotlin" },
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
      { name: "RAG / GenAI", key: "rag" },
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
  "Kotlin KMP",
  "SQLite WAL",
  "Next.js 16",
  "React Native",
  "Expo SDK 58",
  "Google Gemini",
  "RAG / GenAI",
  "Remotion",
  "REST APIs",
  "AWS S3",
  "Zustand",
  "EAS Build",
  "Docker",
  "GitHub Actions",
];

export const CAPABILITIES_MARQUEE = [
  "Full-Stack Web",
  "Android & Kotlin KMP",
  "RAG & Hybrid Search",
  "Clean Specs & PRDs",
  "Real-Device QA",
  "Automated Unit Tests",
  "9:16 Video Pipelines",
  "Role-Based Workspaces",
  "Cloud Storage & CI/CD",
  "Structured LLM Outputs",
];
