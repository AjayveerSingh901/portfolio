"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Film,
  GitCommitHorizontal,
  ImageIcon,
  Sparkles,
  Users,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { withBasePath } from "@/lib/site";

interface ProjectPreviewProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectPreview({
  project,
  className = "",
}: ProjectPreviewProps) {
  if (project.previewKind === "pulsebalance" && project.slides?.[0]) {
    const heroSlide = withBasePath(project.slides[0].src);
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070e1c] ${className}`}
      >
        {/* Soft ambient sky-blue pedestal glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(96,165,250,0.20),transparent_68%)]"
        />
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(96,165,250,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.12)_1px,transparent_1px)] [background-size:22px_22px]" />

        {/* Real PulseBalance store slide framed cleanly with zero text cropping */}
        <div className="relative flex h-full w-full items-center justify-center p-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroSlide}
            alt="PulseBalance Android workout tracker screenshot"
            loading="lazy"
            className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(2,6,23,0.9)] transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>

        {/* Tiny slide count badge */}
        <span className="absolute top-2.5 right-2.5 rounded-full border border-[#60a5fa]/35 bg-[#0b1220]/88 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#93c5fd] backdrop-blur-md">
          {project.slides.length} slides
        </span>
      </div>
    );
  }

  if (project.previewKind === "teachscene") {
    return (
      <div
        aria-hidden="true"
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070e1c] p-3.5 ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(96,165,250,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.1)_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(96,165,250,0.22),transparent_60%)]" />

        <div className="relative flex h-full items-center justify-between gap-3">
          {/* Left: Prompt -> Script -> Voice pipeline column */}
          <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-0.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#93c5fd]">
              <Film className="h-3 w-3 shrink-0 text-[#60a5fa]" />
              <span className="truncate">9:16 Reels Studio</span>
            </div>

            <div className="space-y-1.5">
              {[
                { label: "01 Topic Prompt", sub: "Gemini script" },
                { label: "02 Voiceover", sub: "Kokoro · Azure" },
                { label: "03 Auto Captions", sub: "Remotion MP4" },
              ].map((step, i) => (
                <motion.div
                  key={step.label}
                  animate={{ opacity: [0.68, 1, 0.68] }}
                  transition={{
                    duration: 2.6,
                    delay: i * 0.45,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0f192d]/90 px-2.5 py-1.5"
                >
                  <span className="truncate font-mono text-[8.5px] font-medium text-[#e2e8f0]">
                    {step.label}
                  </span>
                  <span className="ml-1 shrink-0 font-mono text-[7.5px] text-[#60a5fa]">
                    {step.sub}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-2 font-mono text-[8.5px] text-[#94a3b8]">
              <span className="inline-flex items-center gap-1 text-[#6ee7b7]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                1080×1920
              </span>
              <span className="truncate">· S3 Ready</span>
            </div>
          </div>

          {/* Right: Crisp Instagram Reels-style 9:16 vertical phone frame */}
          <div className="relative h-full shrink-0 aspect-[9/16] overflow-hidden rounded-[14px] border border-[#60a5fa]/45 bg-[#0b1629] p-1.5 shadow-[0_12px_30px_-10px_rgba(59,130,246,0.55)]">
            {/* Inner vertical video canvas */}
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[9px] bg-[linear-gradient(165deg,#132a4f_0%,#0b1528_52%,#09101d_100%)] p-1.5">
              {/* Top tiny Reels header */}
              <div className="flex items-center justify-between font-mono text-[6px] text-[#bae6fd]">
                <span>REEL</span>
                <span className="h-1 w-1 rounded-full bg-[#34d399]" />
              </div>

              {/* Center animated motion-graphic rings + waveform */}
              <div className="relative flex flex-col items-center justify-center">
                <motion.div
                  animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#60a5fa]/50 bg-[#60a5fa]/15"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#93c5fd]" />
                </motion.div>

                <div className="mt-2 flex h-3.5 items-center gap-[2px]">
                  {[6, 11, 8, 13, 9, 12, 7].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ scaleY: [0.4, 1, 0.45] }}
                      transition={{
                        duration: 1.2 + (i % 3) * 0.2,
                        repeat: Infinity,
                        delay: i * 0.08,
                      }}
                      style={{ height: `${h}px`, transformOrigin: "center" }}
                      className="w-[2px] rounded-full bg-[#93c5fd]"
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Reels caption pill + sweeping progress bar */}
              <div>
                <div className="space-y-1 rounded bg-[#070e1c]/75 p-1 backdrop-blur-sm">
                  <div className="h-1 w-4/5 rounded-full bg-[#f8fafc]/85" />
                  <div className="h-1 w-3/5 rounded-full bg-[#60a5fa]/75" />
                </div>
                <div className="mt-1.5 h-[2px] w-full overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    animate={{ width: ["15%", "100%", "15%"] }}
                    transition={{
                      duration: 4.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#60a5fa] to-[#e2e8f0]"
                  />
                </div>
              </div>

              {/* Tiny right-edge Instagram-style action dots */}
              <div className="pointer-events-none absolute right-1 bottom-9 flex flex-col gap-1.5 opacity-65">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e2e8f0]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#93c5fd]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewKind === "orvio") {
    const milestones = project.milestones ?? [];
    return (
      <div
        aria-hidden="true"
        className={`relative flex min-h-[228px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#070e1c] p-3.5 sm:aspect-[16/10] sm:min-h-0 sm:p-4 ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(96,165,250,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.1)_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(96,165,250,0.18),transparent_58%)]" />

        <div className="relative flex flex-1 flex-col justify-between gap-2.5">
          {/* Header status row */}
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#93c5fd]">
            <span className="inline-flex items-center gap-1.5 truncate">
              <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0 text-[#60a5fa]" />
              <span>Build Milestones · KMP</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#60a5fa]/35 bg-[#60a5fa]/12 px-2 py-0.5 text-[9.5px] text-[#93c5fd]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
              Active · 2.3
            </span>
          </div>

          {/* Clean real-commit milestone list (no decorative media-player UI) */}
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {milestones.map((m) => (
              <div
                key={m.step}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 ${
                  m.current
                    ? "border-[#60a5fa]/55 bg-[#162849]/95 sm:col-span-2"
                    : "border-white/10 bg-[#0f192d]/85"
                }`}
              >
                <CheckCircle2
                  className={`h-3 w-3 shrink-0 ${
                    m.current ? "text-[#60a5fa]" : "text-[#34d399]"
                  }`}
                />
                <span className="shrink-0 font-mono text-[8.5px] font-medium text-[#93c5fd]">
                  {m.step}
                </span>
                <span className="truncate font-mono text-[8.5px] text-[#e2e8f0]">
                  {m.label}
                </span>
                {m.current && (
                  <span className="ml-auto hidden shrink-0 font-mono text-[8px] uppercase tracking-wider text-[#93c5fd] sm:inline">
                    Latest
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Architecture summary footer */}
          <div className="flex items-center justify-between font-mono text-[9.5px] text-[#94a3b8]">
            <span>androidApp · shared · Room v1</span>
            <span className="text-[#93c5fd]">{milestones.length} steps logged</span>
          </div>
        </div>
      </div>
    );
  }

  // Marry Mint animated workspace preview
  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070e1c] p-4 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(96,165,250,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.1)_1px,transparent_1px)] [background-size:20px_20px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(147,197,253,0.18),transparent_60%)]" />

      <div className="relative flex h-full flex-col justify-between">
        {/* Top bar */}
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#93c5fd]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-[#60a5fa]" />
            RBAC Workspace
          </span>
          <span className="rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/12 px-2 py-0.5 text-[9.5px]">
            Argon2id
          </span>
        </div>

        {/* Workspace modules grid */}
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-7 space-y-2 rounded-lg border border-white/10 bg-[#0f192d]/90 p-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#93c5fd]">
              <Users className="h-3 w-3 text-[#60a5fa]" />
              Guest RSVP Links
            </div>
            {["Bride Family", "Groom Family", "No-Account Guest"].map(
              (label, i) => (
                <motion.div
                  key={label}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{
                    duration: 2.6,
                    delay: i * 0.4,
                    repeat: Infinity,
                  }}
                  className="flex items-center justify-between rounded bg-[#111c33] px-2 py-1"
                >
                  <span className="font-mono text-[8.5px] text-[#cbd5e1]">
                    {label}
                  </span>
                  <CheckCircle2 className="h-2.5 w-2.5 text-[#34d399]" />
                </motion.div>
              )
            )}
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-[#0f192d]/90 p-2.5">
            <div className="flex items-center gap-1 font-mono text-[9px] text-[#93c5fd]">
              <ImageIcon className="h-3 w-3 text-[#60a5fa]" />
              S3 Gallery
            </div>
            <div className="mt-1.5 grid flex-1 grid-cols-2 gap-1.5">
              {[0, 1, 2, 3].map((tile) => (
                <motion.div
                  key={tile}
                  animate={{ opacity: [0.45, 0.9, 0.45] }}
                  transition={{
                    duration: 2.8,
                    delay: tile * 0.28,
                    repeat: Infinity,
                  }}
                  className="rounded bg-gradient-to-br from-[#60a5fa]/35 to-[#1d4ed8]/20"
                />
              ))}
            </div>
            <span className="mt-1.5 font-mono text-[8px] text-[#94a3b8]">
              1 GB Quota
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9.5px] text-[#94a3b8]">
          <span>Next.js 16 · MongoDB Atlas</span>
          <span className="inline-flex items-center gap-1 text-[#6ee7b7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
            CI Passing
          </span>
        </div>
      </div>
    </div>
  );
}
