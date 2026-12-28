"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Film, ImageIcon, Sparkles, Users } from "lucide-react";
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
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070e1c] p-4 ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(96,165,250,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.1)_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(96,165,250,0.18),transparent_60%)]" />

        <div className="relative flex h-full flex-col justify-between">
          {/* Top micro header */}
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#93c5fd]">
            <span className="inline-flex items-center gap-1.5">
              <Film className="h-3 w-3 text-[#60a5fa]" />
              1080×1920 MP4
            </span>
            <span className="rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/12 px-2 py-0.5 text-[9.5px]">
              Remotion · Gemini
            </span>
          </div>

          {/* Storyboard scenes + moving playhead */}
          <div className="relative rounded-lg border border-white/10 bg-[#0f192d]/90 p-3">
            <div className="grid grid-cols-3 gap-2">
              {["Scene 01", "Scene 02", "Scene 03"].map((scene, i) => (
                <motion.div
                  key={scene}
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{
                    duration: 2.2,
                    delay: i * 0.45,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="rounded-md border border-[#60a5fa]/25 bg-[#111c33] p-2"
                >
                  <div className="h-1.5 w-8 rounded-full bg-[#60a5fa]/70" />
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/15" />
                  <p className="mt-2 font-mono text-[8.5px] text-[#94a3b8]">
                    {scene}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Audio narration waveform */}
            <div className="mt-2.5 flex h-6 items-center gap-[3px] rounded-md bg-[#09101d] px-2">
              {[7, 13, 10, 16, 11, 18, 9, 14, 17, 10, 15, 8, 14, 16, 11, 13, 8, 15].map(
                (h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.4, 1, 0.5] }}
                    transition={{
                      duration: 1.4 + (i % 4) * 0.2,
                      repeat: Infinity,
                      delay: i * 0.06,
                    }}
                    style={{ height: `${h}px`, transformOrigin: "center" }}
                    className="flex-1 rounded-full bg-gradient-to-t from-[#3b82f6]/70 to-[#93c5fd]"
                  />
                )
              )}
            </div>

            {/* Sweeping playhead */}
            <motion.span
              animate={{ left: ["8%", "90%", "8%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute top-2 bottom-2 w-[1.5px] rounded-full bg-[#f8fafc] shadow-[0_0_8px_#60a5fa]"
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[9.5px] text-[#94a3b8]">
            <span>Kokoro AI · Azure Speech</span>
            <span className="inline-flex items-center gap-1 text-[#6ee7b7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
              S3 Verified
            </span>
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
