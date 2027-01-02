"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, X } from "lucide-react";
import { CAPABILITIES_MARQUEE, SKILL_GROUPS, TECH_MARQUEE } from "@/data/skills";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TECH_META, TechIcon } from "@/components/TechIcon";

// Maps skill keys to real stack substrings used in src/data/projects.ts
const SKILL_MATCH_TERMS: Record<string, string[]> = {
  typescript: ["typescript"],
  kotlin: ["kotlin", "kmp"],
  react: ["react 19", "react.js", "react-native"],
  nextjs: ["next.js"],
  expo: ["expo", "react native"],
  nodejs: ["node.js"],
  tailwind: ["tailwind"],
  mongodb: ["mongodb"],
  sqlite: ["sqlite"],
  gemini: ["gemini"],
  docker: ["docker"],
  aws: ["aws s3"],
  vercel: ["vercel"],
  git: ["github", "git"],
};

function findMatchingProjects(skillKey: string): ProjectItem[] {
  const terms = SKILL_MATCH_TERMS[skillKey];
  if (!terms) return [];
  return PROJECTS.filter((project) => {
    const stackText = project.stack.join(" ").toLowerCase();
    return terms.some((term) => stackText.includes(term));
  });
}

export function TechSection() {
  const [selectedSkill, setSelectedSkill] = useState<{
    key: string;
    name: string;
  } | null>(null);

  const matchedProjects = useMemo(
    () => (selectedSkill ? findMatchingProjects(selectedSkill.key) : []),
    [selectedSkill]
  );

  const handleToggleSkill = (key: string, name: string) => {
    setSelectedSkill((prev) => (prev?.key === key ? null : { key, name }));
  };

  return (
    <section
      id="tech"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle cool sky-blue radial ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -z-10 h-80 w-[760px] max-w-[92vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.09),transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="CORE STACK"
          title="Technologies"
          subtitle="Click any technology icon to see which public projects use it."
        />

        {/* Master glassmorphic container with 3 categorized rows of floating halo-lit icon discs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-10"
        >
          <SpotlightCard className="p-5 sm:p-8 lg:p-9">
            <div className="space-y-8">
              {SKILL_GROUPS.map((group, groupIdx) => (
                <div
                  key={group.id}
                  className={
                    groupIdx > 0 ? "border-t border-white/8 pt-7" : ""
                  }
                >
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-[160px_1fr] lg:items-start lg:gap-8">
                    <div className="flex items-center gap-2 lg:pt-4">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#60a5fa] shadow-[0_0_8px_#60a5fa]"
                      />
                      <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#93c5fd]">
                        {group.label}
                      </h3>
                    </div>

                    <ul
                      className={`grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-6 lg:gap-x-2.5 lg:gap-y-6 ${
                        group.items.length >= 9
                          ? "lg:grid-cols-5 xl:grid-cols-9"
                          : "lg:grid-cols-8"
                      }`}
                    >
                      {group.items.map((skill, idx) => {
                        const glow =
                          TECH_META[skill.key]?.glow ??
                          "rgba(96, 165, 250, 0.30)";
                        const isSelected = selectedSkill?.key === skill.key;
                        const isDimmed = selectedSkill && !isSelected;

                        return (
                          <motion.li
                            key={skill.key}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{
                              delay: Math.min(idx * 0.04, 0.28),
                              duration: 0.38,
                              ease: "easeOut",
                            }}
                            className={`flex flex-col items-center transition-opacity duration-200 ${
                              isDimmed ? "opacity-45 hover:opacity-90" : "opacity-100"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleSkill(skill.key, skill.name)
                              }
                              aria-pressed={isSelected}
                              className="group flex flex-col items-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111c33]"
                            >
                              {/* Floating halo-lit icon pedestal */}
                              <div className="relative flex flex-col items-center">
                                <div
                                  style={{
                                    background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`,
                                  }}
                                  className={`pointer-events-none absolute -inset-2 rounded-full blur-md transition-opacity duration-300 ${
                                    isSelected
                                      ? "opacity-100"
                                      : "opacity-55 group-hover:opacity-100"
                                  }`}
                                  aria-hidden="true"
                                />
                                <div
                                  className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 ${
                                    isSelected
                                      ? "-translate-y-1.5 border-[#60a5fa] bg-[#162849] ring-2 ring-[#60a5fa]/35"
                                      : "border-white/12 bg-[#0b1528]/95 group-hover:-translate-y-1.5 group-hover:border-[#60a5fa]/50 group-hover:bg-[#111f3a]"
                                  }`}
                                >
                                  <TechIcon techKey={skill.key} />
                                </div>
                                {/* Grounded elliptical floor-shadow disc underneath */}
                                <span
                                  aria-hidden="true"
                                  className={`mt-2 h-1.5 rounded-full blur-[2.5px] transition-all duration-300 ${
                                    isSelected
                                      ? "w-7 bg-[#60a5fa]/45"
                                      : "w-9 bg-black/65 group-hover:w-7 group-hover:bg-[#60a5fa]/35"
                                  }`}
                                />
                              </div>

                              <span
                                className={`mt-1.5 text-center font-sans text-[12px] font-medium leading-tight transition-colors ${
                                  isSelected
                                    ? "text-[#93c5fd]"
                                    : "text-[#cbd5e1] group-hover:text-[#f8fafc]"
                                }`}
                              >
                                {skill.name}
                              </span>
                            </button>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive cross-reference panel */}
            <AnimatePresence>
              {selectedSkill && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 rounded-xl border border-[#60a5fa]/30 bg-[#09101d]/90 p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-xs text-[#93c5fd]">
                        Used in{" "}
                        <span className="font-semibold text-[#f8fafc]">
                          {matchedProjects.length}
                        </span>{" "}
                        public{" "}
                        {matchedProjects.length === 1 ? "project" : "projects"}{" "}
                        for{" "}
                        <span className="font-semibold text-[#60a5fa]">
                          {selectedSkill.name}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(null)}
                        aria-label="Clear selected technology"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#94a3b8] transition hover:border-[#60a5fa]/60 hover:text-[#f8fafc]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    {matchedProjects.length > 0 ? (
                      <div className="mt-3.5 flex flex-wrap gap-2.5">
                        {matchedProjects.map((project) => (
                          <div
                            key={project.id}
                            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#111c33] py-1.5 pr-2 pl-3.5 text-xs"
                          >
                            <span className="font-display font-semibold text-[#f8fafc]">
                              {project.title}
                            </span>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 rounded-full bg-[#60a5fa] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0b1220] transition hover:bg-[#93c5fd]"
                              >
                                <span>Live</span>
                                <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                              </a>
                            )}
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[10px] transition ${
                                project.liveUrl
                                  ? "border border-white/15 text-[#cbd5e1] hover:border-[#60a5fa]/50"
                                  : "bg-[#60a5fa] font-semibold text-[#0b1220] hover:bg-[#93c5fd]"
                              }`}
                            >
                              <Code2 className="h-2.5 w-2.5" aria-hidden="true" />
                              <span>Repo</span>
                            </a>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-2.5 text-xs text-[#94a3b8]">
                        {selectedSkill.key === "rag"
                          ? "Active GenAI focus area covering chunking, embeddings, Qdrant, hybrid search (BM25 + RRF), structured outputs, and tool calling / MCP — extending beyond Gemini-powered workflows in TeachScene AI."
                          : "Core foundational / backend tool used across coursework, DSA problem solving, or freelance builds outside the 4 featured repos."}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </motion.div>

        {/* Dual-row edge-faded continuous CSS marquee (opposite scroll directions) */}
        <div className="mt-7 space-y-2.5">
          <div className="marquee-mask overflow-hidden rounded-full border border-white/8 bg-[#0f172a]/55 py-2.5 backdrop-blur-sm">
            <div className="marquee-track items-center">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 items-center gap-6 pr-6"
                >
                  {TECH_MARQUEE.map((phrase) => (
                    <span
                      key={`${dup}-${phrase}`}
                      className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap font-mono text-xs tracking-wide text-[#94a3b8]"
                    >
                      <span className="transition-colors hover:text-[#93c5fd]">
                        {phrase}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[#60a5fa]/70"
                      />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="marquee-mask overflow-hidden rounded-full border border-[#60a5fa]/12 bg-[#09101d]/65 py-2.5 backdrop-blur-sm">
            <div className="marquee-track-reverse items-center">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 items-center gap-6 pr-6"
                >
                  {CAPABILITIES_MARQUEE.map((phrase) => (
                    <span
                      key={`${dup}-${phrase}`}
                      className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap font-mono text-[11.5px] tracking-wide text-[#93c5fd]/85"
                    >
                      <span className="transition-colors hover:text-[#f8fafc]">
                        {phrase}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[9px] text-[#60a5fa]/80"
                      >
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
