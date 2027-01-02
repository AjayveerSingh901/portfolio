"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Maximize2 } from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilter,
  type ProjectItem,
} from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProjectPreview } from "@/components/ProjectPreview";
import { CaseStudyModal } from "@/components/CaseStudyModal";

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle radial backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-1/4 -z-10 h-80 w-[680px] max-w-[90vw] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.08),transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Heading + interactive filter tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Projects"
            subtitle="Four public projects spanning Android & Kotlin Multiplatform, AI video pipelines, and full-stack web workspaces."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-[#0f172a]/80 p-1.5 backdrop-blur-md"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`relative min-h-[36px] rounded-full px-4 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] ${
                    active
                      ? "text-[#0b1220]"
                      : "text-[#94a3b8] hover:text-[#e2e8f0]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#60a5fa] shadow-[0_0_20px_-5px_rgba(96,165,250,0.85)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Equal-height responsive 2x2 project grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: "easeOut",
                }}
                className="h-full"
              >
                <SpotlightCard className="group flex h-full flex-col p-4 sm:p-5">
                  {/* Clickable preview stage */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open ${project.title} case study`}
                    className="block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
                  >
                    <ProjectPreview project={project} />
                  </button>

                  {/* Title + meta + Idea D Updated badge */}
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#f8fafc] transition-colors group-hover:text-[#93c5fd]">
                        {project.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-[#94a3b8]">
                          {project.timeline}
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[9.5px] text-[#cbd5e1]">
                          {project.updatedLabel}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#60a5fa]/25 bg-[#60a5fa]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#93c5fd]">
                      {project.categories.join(" · ")}
                    </span>
                  </div>

                  {/* Concise summary */}
                  <p className="mt-3 text-[14px] leading-relaxed text-[#94a3b8]">
                    {project.summary}
                  </p>

                  {/* Stack pills (top 5 concise pills on card; full list in modal) */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#09101d] px-2 py-0.5 font-mono text-[10.5px] text-[#cbd5e1]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-[#94a3b8]">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Bottom-pinned action row */}
                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                      {project.liveUrl ? (
                        <>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-shimmer inline-flex min-h-[34px] items-center gap-1 whitespace-nowrap rounded-full bg-[#60a5fa] px-3.5 text-[11.5px] font-semibold text-[#0b1220] transition hover:bg-[#93c5fd]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[34px] items-center gap-1 whitespace-nowrap rounded-full border border-white/18 bg-[#09101d] px-3 text-[11.5px] font-medium text-[#e2e8f0] transition hover:border-[#60a5fa]/60"
                          >
                            <Code2 className="h-3 w-3 text-[#93c5fd]" aria-hidden="true" />
                            <span>Source</span>
                          </a>
                        </>
                      ) : (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-shimmer inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#60a5fa] px-3.5 text-[11.5px] font-semibold text-[#0b1220] transition hover:bg-[#93c5fd]"
                        >
                          <Code2 className="h-3 w-3" aria-hidden="true" />
                          <span>Source</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="ml-auto inline-flex min-h-[34px] items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-[11.5px] font-medium text-[#93c5fd] transition hover:bg-[#60a5fa]/12 hover:text-[#f8fafc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
                      >
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer GitHub CTA */}
        <div className="mt-9 text-center">
          <a
            href={PROFILE.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/15 bg-[#111c33]/75 px-5 font-mono text-xs text-[#cbd5e1] transition hover:border-[#60a5fa]/55 hover:text-[#93c5fd]"
          >
            <span>Explore more on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Case-Study Detail Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
