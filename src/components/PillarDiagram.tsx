"use client";

import { motion } from "framer-motion";

interface PillarDiagramProps {
  kind: "fullstack" | "mobile" | "ai";
}

export function PillarDiagram({ kind }: PillarDiagramProps) {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-white/10 bg-[#09101d] p-4"
    >
      {/* Subtle engineering blueprint grid background */}
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(96,165,250,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.08)_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* Micro status label */}
      <div className="relative mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#60a5fa]">
        <span>
          {kind === "fullstack"
            ? "REQUEST · RESPONSE"
            : kind === "mobile"
              ? "SQLITE · TIMER LOOP"
              : "PROMPT · RENDER MP4"}
        </span>
        <span className="inline-flex items-center gap-1 text-[#94a3b8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
          live
        </span>
      </div>

      {kind === "fullstack" && <FullStackSvg />}
      {kind === "mobile" && <MobileSvg />}
      {kind === "ai" && <AiPipelineSvg />}
    </div>
  );
}

function FullStackSvg() {
  return (
    <svg viewBox="0 0 280 96" className="relative h-[96px] w-full">
      {/* Connecting lines */}
      <line
        x1="64"
        y1="48"
        x2="112"
        y2="48"
        stroke="rgba(96,165,250,0.35)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <line
        x1="168"
        y1="48"
        x2="216"
        y2="48"
        stroke="rgba(96,165,250,0.35)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Animated gliding forward request packet */}
      <motion.circle
        r="3.8"
        cy="48"
        fill="#60a5fa"
        animate={{ cx: [64, 140, 216] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        r="7"
        cy="48"
        fill="rgba(96,165,250,0.22)"
        animate={{ cx: [64, 140, 216] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated returning response packet */}
      <motion.circle
        r="3"
        cy="48"
        fill="#bae6fd"
        animate={{ cx: [216, 140, 64] }}
        transition={{
          duration: 2.6,
          delay: 1.3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* CLIENT node */}
      <rect
        x="10"
        y="24"
        width="54"
        height="48"
        rx="10"
        fill="#111c33"
        stroke="rgba(96,165,250,0.45)"
      />
      <rect x="20" y="36" width="34" height="5" rx="2.5" fill="#60a5fa" opacity="0.7" />
      <rect x="20" y="45" width="24" height="4" rx="2" fill="#94a3b8" opacity="0.45" />
      <text
        x="37"
        y="63"
        textAnchor="middle"
        fill="#cbd5e1"
        fontSize="8.5"
        fontFamily="monospace"
      >
        CLIENT
      </text>

      {/* API node */}
      <rect
        x="112"
        y="20"
        width="56"
        height="56"
        rx="12"
        fill="#162442"
        stroke="#60a5fa"
        strokeWidth="1.3"
      />
      <motion.rect
        x="122"
        y="33"
        width="36"
        height="5"
        rx="2.5"
        fill="#93c5fd"
        animate={{ opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <motion.rect
        x="122"
        y="42"
        width="26"
        height="5"
        rx="2.5"
        fill="#60a5fa"
        animate={{ opacity: [0.35, 0.9, 0.35] }}
        transition={{ duration: 1.8, delay: 0.35, repeat: Infinity }}
      />
      <text
        x="140"
        y="65"
        textAnchor="middle"
        fill="#f8fafc"
        fontSize="9"
        fontWeight="600"
        fontFamily="monospace"
      >
        API
      </text>

      {/* DB node */}
      <rect
        x="216"
        y="24"
        width="54"
        height="48"
        rx="10"
        fill="#111c33"
        stroke="rgba(96,165,250,0.45)"
      />
      <ellipse cx="243" cy="37" rx="14" ry="4" fill="none" stroke="#93c5fd" strokeWidth="1.3" />
      <path
        d="M229 37V48C229 50.2 235.3 52 243 52C250.7 52 257 50.2 257 48V37"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="1.3"
      />
      <text
        x="243"
        y="64"
        textAnchor="middle"
        fill="#cbd5e1"
        fontSize="8.5"
        fontFamily="monospace"
      >
        ATLAS
      </text>
    </svg>
  );
}

function MobileSvg() {
  return (
    <svg viewBox="0 0 280 96" className="relative h-[96px] w-full">
      {/* Android device frame */}
      <rect
        x="20"
        y="10"
        width="52"
        height="76"
        rx="11"
        fill="#111c33"
        stroke="#60a5fa"
        strokeWidth="1.3"
      />
      <rect x="38" y="15" width="16" height="3" rx="1.5" fill="#64748b" opacity="0.6" />
      {/* Animated circular timer arc inside device */}
      <circle
        cx="46"
        cy="45"
        r="14"
        fill="none"
        stroke="rgba(148,163,184,0.22)"
        strokeWidth="3.5"
      />
      <motion.circle
        cx="46"
        cy="45"
        r="14"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="88"
        initial={{ strokeDashoffset: 88 }}
        animate={{ strokeDashoffset: [88, 12, 88] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        transform="rotate(-90 46 45)"
      />
      <rect x="30" y="68" width="32" height="5" rx="2.5" fill="#93c5fd" opacity="0.55" />
      <rect x="34" y="76" width="24" height="3" rx="1.5" fill="#64748b" opacity="0.45" />

      {/* Sync pulse wave bridge */}
      <line
        x1="78"
        y1="48"
        x2="128"
        y2="48"
        stroke="rgba(96,165,250,0.3)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <motion.circle
        cy="48"
        r="3.2"
        fill="#60a5fa"
        animate={{ cx: [78, 128] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Live metric & SQLite card */}
      <rect
        x="130"
        y="16"
        width="132"
        height="64"
        rx="11"
        fill="#111c33"
        stroke="rgba(96,165,250,0.35)"
      />
      <text
        x="144"
        y="32"
        fill="#93c5fd"
        fontSize="8.5"
        fontFamily="monospace"
      >
        LOCAL STATE · WAL
      </text>

      {/* Animated bar chart */}
      {[18, 28, 22, 34, 26, 38, 30].map((h, i) => (
        <motion.rect
          key={i}
          x={144 + i * 16}
          y={70 - h}
          width="9"
          height={h}
          rx="2.5"
          fill={i === 5 ? "#60a5fa" : "rgba(147,197,253,0.45)"}
          animate={{ scaleY: [0.55, 1, 0.7] }}
          transition={{
            duration: 1.8 + i * 0.14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
          style={{ transformOrigin: `${148.5 + i * 16}px 70px` }}
        />
      ))}
    </svg>
  );
}

function AiPipelineSvg() {
  return (
    <svg viewBox="0 0 280 96" className="relative h-[96px] w-full">
      {/* Prompt tokens box */}
      <rect
        x="10"
        y="22"
        width="68"
        height="52"
        rx="10"
        fill="#111c33"
        stroke="rgba(96,165,250,0.4)"
      />
      <motion.rect
        x="18"
        y="33"
        width="44"
        height="5"
        rx="2.5"
        fill="#93c5fd"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.9, repeat: Infinity }}
      />
      <motion.rect
        x="18"
        y="42"
        width="50"
        height="5"
        rx="2.5"
        fill="#60a5fa"
        animate={{ opacity: [0.35, 0.9, 0.35] }}
        transition={{ duration: 1.9, delay: 0.25, repeat: Infinity }}
      />
      <motion.rect
        x="18"
        y="51"
        width="32"
        height="5"
        rx="2.5"
        fill="#64748b"
        animate={{ opacity: [0.35, 0.85, 0.35] }}
        transition={{ duration: 1.9, delay: 0.5, repeat: Infinity }}
      />
      <text
        x="44"
        y="67"
        textAnchor="middle"
        fill="#cbd5e1"
        fontSize="7.5"
        fontFamily="monospace"
      >
        PROMPT
      </text>

      {/* Connector arrows */}
      <line
        x1="80"
        y1="48"
        x2="104"
        y2="48"
        stroke="rgba(96,165,250,0.4)"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <motion.circle
        cy="48"
        r="2.8"
        fill="#60a5fa"
        animate={{ cx: [80, 104] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />

      {/* Gemini / Voice core */}
      <rect
        x="106"
        y="22"
        width="52"
        height="52"
        rx="12"
        fill="#162442"
        stroke="#60a5fa"
        strokeWidth="1.3"
      />
      <motion.path
        d="M132 33L134.8 40.2L142 43L134.8 45.8L132 53L129.2 45.8L122 43L129.2 40.2Z"
        fill="#93c5fd"
        animate={{ scale: [0.85, 1.12, 0.85], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "132px 43px" }}
      />
      <text
        x="132"
        y="66"
        textAnchor="middle"
        fill="#f8fafc"
        fontSize="7.5"
        fontWeight="600"
        fontFamily="monospace"
      >
        GEMINI
      </text>

      <line
        x1="160"
        y1="48"
        x2="180"
        y2="48"
        stroke="rgba(96,165,250,0.4)"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <motion.circle
        cy="48"
        r="2.8"
        fill="#bae6fd"
        animate={{ cx: [160, 180] }}
        transition={{ duration: 1.4, delay: 0.7, repeat: Infinity }}
      />

      {/* Timeline / 1080x1920 MP4 output */}
      <rect
        x="182"
        y="16"
        width="88"
        height="64"
        rx="10"
        fill="#111c33"
        stroke="rgba(96,165,250,0.45)"
      />
      <text
        x="190"
        y="30"
        fill="#93c5fd"
        fontSize="7.5"
        fontFamily="monospace"
      >
        1080×1920 MP4
      </text>
      {/* Video scene blocks */}
      <rect x="190" y="38" width="22" height="12" rx="3" fill="#3b82f6" opacity="0.65" />
      <rect x="215" y="38" width="20" height="12" rx="3" fill="#60a5fa" opacity="0.7" />
      <rect x="238" y="38" width="24" height="12" rx="3" fill="#93c5fd" opacity="0.55" />
      {/* Audio narration bar */}
      <rect x="190" y="55" width="72" height="8" rx="3" fill="rgba(96,165,250,0.2)" />
      {/* Moving playhead */}
      <motion.line
        y1="34"
        y2="68"
        stroke="#f8fafc"
        strokeWidth="1.6"
        strokeLinecap="round"
        animate={{ x1: [192, 260, 192], x2: [192, 260, 192] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}
