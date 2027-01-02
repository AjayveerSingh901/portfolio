"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Film,
  Music2,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

const projectTitle = (id: string, fallback: string) =>
  PROJECTS.find((p) => p.id === id)?.title ?? fallback;

const STATUS_ITEMS = [
  {
    id: "pulsebalance",
    title: projectTitle("pulsebalance", "PulseBalance"),
    badge: "v1.0.0",
    meta: "Android · 488 diagrams · 53/53 tests",
    icon: Smartphone,
    accent: "text-[#60a5fa]",
    href: "#projects",
  },
  {
    id: "teachscene-ai",
    title: projectTitle("teachscene-ai", "TeachScene AI"),
    badge: "Live",
    meta: "Gemini · Remotion · 1080×1920 MP4",
    icon: Film,
    accent: "text-[#93c5fd]",
    href: "#projects",
  },
  {
    id: "marry-mint",
    title: projectTitle("marry-mint", "Marry Mint"),
    badge: "Live",
    meta: "Next.js 16 · MongoDB · AWS S3",
    icon: Sparkles,
    accent: "text-[#bae6fd]",
    href: "#projects",
  },
  {
    id: "orvio-player",
    title: projectTitle("orvio-player", "Orvio Player"),
    badge: "Step 2.3",
    meta: "Kotlin KMP · Room v1 · MediaStore",
    icon: Music2,
    accent: "text-[#7dd3fc]",
    href: "#projects",
  },
] as const;

export function HeroVisual() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 9,
      rotateY: (px - 0.5) * 11,
    });
    setSpot({ x: px * 100, y: py * 100 });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpot({ x: 50, y: 50 });
  };

  return (
    <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
      {/* Ambient sky-blue nebula glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(circle_at_50%_45%,rgba(96,165,250,0.24),rgba(37,99,235,0.08)_45%,transparent_72%)] blur-2xl"
      />

      {/* Dashed concentric orbital halo ring with glowing sky-blue dot (pure CSS, desktop+) */}
      <div
        aria-hidden="true"
        className="animate-orbit-spin pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#60a5fa]/22 lg:block"
      >
        <span className="absolute -top-[4px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#60a5fa] shadow-[0_0_14px_3px_rgba(96,165,250,0.9)]" />
        <span className="absolute bottom-[14%] left-[12%] h-1.5 w-1.5 rounded-full bg-[#bae6fd]/80 shadow-[0_0_8px_rgba(186,230,253,0.8)]" />
      </div>

      {/* Gently levitating 3D perspective container */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 6.5, ease: "easeInOut", repeat: Infinity }}
        style={{ perspective: 1100 }}
        className="relative"
      >
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            {
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition:
                tilt.rotateX === 0 && tilt.rotateY === 0
                  ? "transform 450ms cubic-bezier(0.22,1,0.36,1)"
                  : "transform 110ms ease-out",
              "--spot-x": `${spot.x}%`,
              "--spot-y": `${spot.y}%`,
            } as React.CSSProperties
          }
          className="spotlight-card overflow-hidden rounded-2xl border border-[#60a5fa]/25 bg-[#0f192d]/85 p-5 shadow-[0_30px_70px_-30px_rgba(2,6,23,0.95)] backdrop-blur-xl sm:p-6"
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]/80" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#94a3b8]">
                <Terminal className="h-3 w-3 text-[#60a5fa]" aria-hidden="true" />
                shipped-systems.json
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#6ee7b7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
              Active
            </span>
          </div>

          {/* 4 public systems list */}
          <div className="mt-4 space-y-2.5">
            {STATUS_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + idx * 0.08, duration: 0.42 }}
                  className="group flex items-center gap-3.5 rounded-xl border border-white/8 bg-[#09101d]/85 p-3 transition-all duration-200 hover:border-[#60a5fa]/45 hover:bg-[#111c33]"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#60a5fa]/20 bg-[#111c33] ${item.accent} shadow-[0_0_18px_-6px_rgba(96,165,250,0.55)] transition group-hover:scale-105`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-semibold text-[#f8fafc]">
                        {item.title}
                      </span>
                      <span className="rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-[#93c5fd]">
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-[#94a3b8]">
                      {item.meta}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#64748b] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60a5fa]"
                    aria-hidden="true"
                  />
                </motion.a>
              );
            })}
          </div>

          {/* Animated mini pulse bar & tagline footer */}
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
            <span className="font-mono text-[11px] text-[#94a3b8]">
              {PROFILE.tagline}
            </span>
            <div className="flex items-center gap-2">
              <div className="flex items-end gap-[3px]" aria-hidden="true">
                {[8, 13, 10, 15, 9].map((h, i) => (
                  <span
                    key={i}
                    style={{
                      height: `${h}px`,
                      animationDuration: `${1.4 + i * 0.18}s`,
                      animationDelay: `${i * 0.12}s`,
                    }}
                    className="animate-eq-bar inline-block w-[3px] shrink-0 rounded-full bg-gradient-to-t from-[#3b82f6] to-[#93c5fd]"
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] font-medium text-[#60a5fa]">
                4/4 Public
              </span>
            </div>
          </div>
        </div>

        {/* Subtle non-overlapping floating corner chips on large desktop only */}
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-4 -right-3 hidden rounded-full border border-[#60a5fa]/35 bg-[#0b1220]/95 px-3 py-1 font-mono text-[11px] text-[#93c5fd] shadow-[0_12px_28px_-10px_rgba(96,165,250,0.6)] backdrop-blur-md xl:inline-flex xl:items-center xl:gap-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
          53/53 Unit Tests
        </motion.div>

        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-3.5 -left-3 hidden rounded-full border border-[#60a5fa]/35 bg-[#0b1220]/95 px-3 py-1 font-mono text-[11px] text-[#93c5fd] shadow-[0_12px_28px_-10px_rgba(96,165,250,0.6)] backdrop-blur-md xl:inline-flex xl:items-center xl:gap-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
          AI &amp; Machine Learning
        </motion.div>
      </motion.div>
    </div>
  );
}
