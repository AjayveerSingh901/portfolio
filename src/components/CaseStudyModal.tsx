"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { withBasePath } from "@/lib/site";
import { ProjectPreview } from "@/components/ProjectPreview";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [slideState, setSlideState] = useState<{ id: string; idx: number }>({
    id: "",
    idx: 0,
  });
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const slides = project?.slides ?? [];
  const slideIdx =
    project && slideState.id === project.id
      ? Math.min(slideState.idx, Math.max(0, slides.length - 1))
      : 0;
  const activeSlide = slides[slideIdx] ?? slides[0];
  const hasGallery = slides.length > 1;

  const goToSlide = (nextIdx: number) => {
    if (!project || slides.length === 0) return;
    setSlideState({
      id: project.id,
      idx: (nextIdx + slides.length) % slides.length,
    });
  };

  useEffect(() => {
    if (!project) return;
    prevFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const slidesCount = project.slides?.length ?? 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (slidesCount > 1 && e.key === "ArrowRight") {
        setSlideState((prev) => ({
          id: project.id,
          idx: ((prev.id === project.id ? prev.idx : 0) + 1) % slidesCount,
        }));
      } else if (slidesCount > 1 && e.key === "ArrowLeft") {
        setSlideState((prev) => ({
          id: project.id,
          idx:
            ((prev.id === project.id ? prev.idx : 0) - 1 + slidesCount) %
            slidesCount,
        }));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevFocusRef.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#050a14]/82 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#60a5fa]/30 bg-[#0f192d] p-5 shadow-[0_32px_90px_-24px_rgba(2,6,23,0.98)] sm:p-7"
          >
            {/* Top close button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0b1220]/90 text-[#e2e8f0] transition hover:border-[#60a5fa] hover:text-[#60a5fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Header */}
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-[#60a5fa]/35 bg-[#60a5fa]/12 px-2.5 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#93c5fd]"
                  >
                    {cat}
                  </span>
                ))}
                <span className="font-mono text-xs text-[#94a3b8]">
                  {project.timeline}
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#cbd5e1]">
                  {project.updatedLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-2.5 py-0.5 font-mono text-[10.5px] text-[#6ee7b7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                  {project.status}
                </span>
              </div>

              <h3
                id="case-study-title"
                className="mt-3 font-display text-2xl font-bold tracking-tight text-[#f8fafc] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-[#94a3b8] sm:text-[15px]">
                {project.subtitle}
              </p>
            </div>

            {/* Interactive Gallery (PulseBalance) or Animated Preview Stage */}
            <div className="mt-5">
              {hasGallery && activeSlide ? (
                <div>
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#070e1c] sm:aspect-[16/9]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(96,165,250,0.16),transparent_68%)]"
                    />
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeSlide.src}
                        src={withBasePath(activeSlide.src)}
                        alt={activeSlide.caption}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.22 }}
                        className="relative h-full w-full object-contain p-2 sm:p-3"
                      />
                    </AnimatePresence>

                    {/* Prev / Next arrows */}
                    <button
                      type="button"
                      onClick={() => goToSlide(slideIdx - 1)}
                      aria-label="Previous slide"
                      className="absolute top-1/2 left-2.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0b1220]/85 text-[#f8fafc] backdrop-blur-md transition hover:border-[#60a5fa] hover:text-[#60a5fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] sm:left-4"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSlide(slideIdx + 1)}
                      aria-label="Next slide"
                      className="absolute top-1/2 right-2.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0b1220]/85 text-[#f8fafc] backdrop-blur-md transition hover:border-[#60a5fa] hover:text-[#60a5fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] sm:right-4"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>

                    {/* Slide counter badge */}
                    <span className="absolute right-3 bottom-3 rounded-full border border-white/15 bg-[#0b1220]/90 px-2.5 py-0.5 font-mono text-[11px] text-[#e2e8f0] backdrop-blur-md">
                      {String(slideIdx + 1).padStart(2, "0")} /{" "}
                      {String(slides.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Caption */}
                  <p className="mt-2.5 text-center font-mono text-xs text-[#94a3b8]">
                    {activeSlide.caption}
                  </p>

                  {/* Selector pills */}
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    {slides.map((slide, idx) => {
                      const active = idx === slideIdx;
                      return (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => goToSlide(idx)}
                          className={`min-h-[34px] rounded-full px-3 font-mono text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] ${
                            active
                              ? "bg-[#60a5fa] text-[#0b1220] shadow-[0_0_16px_-4px_rgba(96,165,250,0.85)]"
                              : "border border-white/12 bg-[#09101d] text-[#94a3b8] hover:border-[#60a5fa]/45 hover:text-[#e2e8f0]"
                          }`}
                        >
                          {slide.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <ProjectPreview project={project} />
              )}
            </div>

            {/* 2-column highlights + stack & action card */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h4 className="font-display text-base font-semibold text-[#f8fafc]">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#cbd5e1]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-white/10 bg-[#09101d] p-4 sm:p-5">
                  <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#93c5fd]">
                    Tech Stack &amp; Links
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#111c33] px-2 py-1 font-mono text-[11px] text-[#cbd5e1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#60a5fa]">
                    {project.architectureNote}
                  </p>

                  <div className="mt-4 flex flex-col gap-2.5">
                    {project.liveUrl ? (
                      <>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-shimmer inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#60a5fa] px-4 text-sm font-semibold text-[#0b1220] transition hover:bg-[#93c5fd]"
                        >
                          <span>Open Live Site</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-white/20 bg-[#111c33] px-4 text-sm font-medium text-[#e2e8f0] transition hover:border-[#60a5fa]/60"
                        >
                          <Code2 className="h-4 w-4 text-[#93c5fd]" aria-hidden="true" />
                          <span>View GitHub Source</span>
                        </a>
                      </>
                    ) : (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#60a5fa] px-4 text-sm font-semibold text-[#0b1220] transition hover:bg-[#93c5fd]"
                      >
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                        <span>View GitHub Source</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {project.apkUrl && (
                      <a
                        href={project.apkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#60a5fa]/35 bg-[#60a5fa]/10 px-4 text-sm font-medium text-[#93c5fd] transition hover:bg-[#60a5fa]/20"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download APK v1.0.0</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
