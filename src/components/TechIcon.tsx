"use client";

import { useId } from "react";
import { Code2, Database, Globe, Layers, Server, Sparkles, Terminal } from "lucide-react";

interface TechIconMeta {
  color: string;
  glow: string;
}

export const TECH_META: Record<string, TechIconMeta> = {
  typescript: { color: "#3178C6", glow: "rgba(49, 120, 198, 0.36)" },
  javascript: { color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.28)" },
  kotlin: { color: "#7F52FF", glow: "rgba(96, 165, 250, 0.40)" },
  python: { color: "#3776AB", glow: "rgba(55, 118, 171, 0.36)" },
  java: { color: "#F89820", glow: "rgba(248, 152, 32, 0.30)" },
  sql: { color: "#60A5FA", glow: "rgba(96, 165, 250, 0.34)" },
  c: { color: "#A8B9CC", glow: "rgba(148, 163, 184, 0.34)" },
  cpp: { color: "#659AD2", glow: "rgba(101, 154, 210, 0.34)" },
  react: { color: "#61DAFB", glow: "rgba(97, 218, 251, 0.32)" },
  nextjs: { color: "#F8FAFC", glow: "rgba(226, 232, 240, 0.26)" },
  expo: { color: "#93C5FD", glow: "rgba(147, 197, 253, 0.34)" },
  nodejs: { color: "#5FA04E", glow: "rgba(95, 160, 78, 0.32)" },
  express: { color: "#E2E8F0", glow: "rgba(148, 163, 184, 0.28)" },
  tailwind: { color: "#38BDF8", glow: "rgba(56, 189, 248, 0.34)" },
  mongodb: { color: "#47A248", glow: "rgba(71, 162, 72, 0.32)" },
  sqlite: { color: "#60A5FA", glow: "rgba(96, 165, 250, 0.34)" },
  api: { color: "#93C5FD", glow: "rgba(147, 197, 253, 0.30)" },
  gemini: { color: "#7DD3FC", glow: "rgba(96, 165, 250, 0.42)" },
  rag: { color: "#60A5FA", glow: "rgba(96, 165, 250, 0.42)" },
  docker: { color: "#2496ED", glow: "rgba(36, 150, 237, 0.34)" },
  aws: { color: "#FF9900", glow: "rgba(255, 153, 0, 0.30)" },
  vercel: { color: "#F8FAFC", glow: "rgba(226, 232, 240, 0.26)" },
  git: { color: "#F05032", glow: "rgba(240, 80, 50, 0.32)" },
};

interface TechIconProps {
  techKey: string;
}

export function TechIcon({ techKey }: TechIconProps) {
  const gradId = useId();
  const color = TECH_META[techKey]?.color ?? "#60A5FA";

  switch (techKey) {
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill={color} />
          <text
            x="12.6"
            y="17.2"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="11.2"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill={color} />
          <text
            x="13"
            y="17.2"
            textAnchor="middle"
            fill="#0B1220"
            fontSize="11.2"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "kotlin":
      return (
        <svg viewBox="0 0 24 24" className="h-5.5 w-5.5" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="55%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
          </defs>
          <polygon points="3,3 21,3 12,12 21,21 3,21" fill={`url(#${gradId})`} />
        </svg>
      );
    case "rag":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <rect x="3" y="4" width="7" height="7" rx="1.5" stroke="#93C5FD" strokeWidth="1.6" />
          <rect x="3" y="13" width="7" height="7" rx="1.5" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M10 7.5h3.5a1.5 1.5 0 0 1 1.5 1.5v1M10 16.5h3.5a1.5 1.5 0 0 0 1.5-1.5v-1" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="18" cy="12" r="3" stroke="#E2E8F0" strokeWidth="1.6" fill="rgba(96,165,250,0.22)" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path
            d="M11.9 3C8.7 3 8.9 4.4 8.9 4.4v1.5h3.1v.6H6.7S4.5 6.3 4.5 9.6s1.9 3.2 1.9 3.2h1.1v-1.6s-.1-1.9 1.9-1.9h3.2s1.8 0 1.8-1.7V4.7S14.7 3 11.9 3Zm-1.7 1.1a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3Z"
            fill="#60A5FA"
          />
          <path
            d="M12.1 21c3.2 0 3-1.4 3-1.4v-1.5H12v-.6h5.3s2.2.2 2.2-3.1-1.9-3.2-1.9-3.2h-1.1v1.6s.1 1.9-1.9 1.9h-3.2s-1.8 0-1.8 1.7v2.9S9.3 21 12.1 21Zm1.7-1.1a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3Z"
            fill="#FBBF24"
          />
        </svg>
      );
    case "c":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke={color} strokeWidth="1.7" />
          <text
            x="12"
            y="15.8"
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            C
          </text>
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <path d="M8 14.5h8.5c0 2.6-1.9 4.5-4.25 4.5S8 17.1 8 14.5Z" stroke={color} strokeWidth="1.8" />
          <path d="M16.5 15h1.2a1.8 1.8 0 0 1 0 3.6h-1.6" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M10.5 6.5c0 1.4-1.2 1.8-1.2 3.2M14 5.5c0 1.6-1.3 2.1-1.3 3.7" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6.5 21h11" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case "sql":
      return <Database className="h-6 w-6" style={{ color }} aria-hidden="true" />;
    case "cpp":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke={color} strokeWidth="1.7" />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            C++
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill={color} />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke={color} strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke={color} strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke={color} strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#0B1220" stroke={color} strokeWidth="1.4" />
          <path d="M8.5 16V8l7.8 9.7" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8v4.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "expo":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <path
            d="M4.5 18.5 11.1 6.2c.4-.7 1.4-.7 1.8 0l6.6 12.3c.3.6-.3 1.2-.9.8L12 12.4l-6.6 6.9c-.6.4-1.2-.2-.9-.8Z"
            fill={color}
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="rgba(95,160,78,0.16)" stroke={color} strokeWidth="1.7" />
          <path d="M9.5 15V9l5 6V9" stroke="#E2E8F0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "express":
      return <Terminal className="h-6 w-6" style={{ color }} aria-hidden="true" />;
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z"
            fill={color}
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <path d="M12 2.5C8.5 7 7 10.6 7 13.8c0 3 2 5.4 4.4 6.2V22h1.2v-2c2.4-.8 4.4-3.2 4.4-6.2 0-3.2-1.5-6.8-5-11.3Z" fill={color} opacity="0.9" />
          <path d="M12 5.5V19" stroke="#E2E8F0" strokeWidth="1.2" opacity="0.65" />
        </svg>
      );
    case "sqlite":
      return <Layers className="h-6 w-6" style={{ color }} aria-hidden="true" />;
    case "api":
      return <Globe className="h-6 w-6" style={{ color }} aria-hidden="true" />;
    case "gemini":
      return <Sparkles className="h-6 w-6" style={{ color }} aria-hidden="true" />;
    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <rect x="4" y="10" width="3" height="2.8" rx="0.5" fill={color} />
          <rect x="7.8" y="10" width="3" height="2.8" rx="0.5" fill={color} />
          <rect x="11.6" y="10" width="3" height="2.8" rx="0.5" fill={color} />
          <rect x="7.8" y="6.6" width="3" height="2.8" rx="0.5" fill={color} />
          <rect x="11.6" y="6.6" width="3" height="2.8" rx="0.5" fill={color} />
          <path d="M2.5 14h16c1.2-.2 2.2-1 2.7-2-.8-.3-1.6-.2-2.2.2-.3-.9-1-1.5-1.8-1.8-.6 1-.5 2-.1 2.7H2.5c0 3.2 2.4 5.9 7.3 5.9 5.5 0 9.4-2.5 10.6-7" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "aws":
      return <Server className="h-6 w-6" style={{ color }} aria-hidden="true" />;
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className="h-5.5 w-5.5" aria-hidden="true">
          <polygon points="12,3 22,20 2,20" fill={color} />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="3" transform="rotate(45 12 12)" fill="rgba(240,80,50,0.16)" stroke={color} strokeWidth="1.6" />
          <circle cx="12" cy="8.5" r="1.5" fill={color} />
          <circle cx="12" cy="15.5" r="1.5" fill={color} />
          <circle cx="15.5" cy="12" r="1.5" fill={color} />
          <path d="M12 10v4M12 9.5l2.5 2.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return <Code2 className="h-6 w-6" style={{ color }} aria-hidden="true" />;
  }
}
