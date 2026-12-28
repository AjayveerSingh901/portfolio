"use client";

import { motion } from "framer-motion";
import { SKILL_GROUPS, TECH_MARQUEE } from "@/data/skills";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TECH_META, TechIcon } from "@/components/TechIcon";

export function TechSection() {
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
          subtitle="Production languages, frameworks, databases, and AI/cloud tools powering my web and mobile builds."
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

                    <ul className="grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 lg:gap-x-3 lg:gap-y-6">
                      {group.items.map((skill, idx) => {
                        const glow =
                          TECH_META[skill.key]?.glow ??
                          "rgba(96, 165, 250, 0.30)";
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
                            className="group flex flex-col items-center"
                          >
                            {/* Floating halo-lit icon pedestal */}
                            <div className="relative flex flex-col items-center">
                              <div
                                style={{
                                  background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`,
                                }}
                                className="pointer-events-none absolute -inset-2 rounded-full opacity-55 blur-md transition-opacity duration-300 group-hover:opacity-100"
                                aria-hidden="true"
                              />
                              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-[#0b1528]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#60a5fa]/50 group-hover:bg-[#111f3a]">
                                <TechIcon techKey={skill.key} />
                              </div>
                              {/* Grounded elliptical floor-shadow disc underneath */}
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-9 rounded-full bg-black/65 blur-[2.5px] transition-all duration-300 group-hover:w-7 group-hover:bg-[#60a5fa]/35"
                              />
                            </div>

                            <span className="mt-1.5 text-center font-sans text-[12px] font-medium leading-tight text-[#cbd5e1] transition-colors group-hover:text-[#f8fafc]">
                              {skill.name}
                            </span>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Edge-faded continuous CSS marquee ticker */}
        <div className="marquee-mask mt-7 overflow-hidden rounded-full border border-white/8 bg-[#0f172a]/55 py-3 backdrop-blur-sm">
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
      </div>
    </section>
  );
}
