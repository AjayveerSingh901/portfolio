"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, Smartphone } from "lucide-react";
import { ENGINEERING_PILLARS, PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PillarDiagram } from "@/components/PillarDiagram";

const PILLAR_ICONS = {
  fullstack: Layers,
  mobile: Smartphone,
  ai: Cpu,
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle radial spotlight glow behind Overview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -z-10 h-72 w-[720px] max-w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.10),transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="INTRODUCTION"
          title="Overview"
          subtitle={PROFILE.overviewBio}
        />

        {/* 3 equal-height Engineering Pillar cards (2+1 balanced tablet, 3-col desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const isThirdOnTablet = idx === 2 ? "md:col-span-2 lg:col-span-1" : "";

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.45,
                  ease: "easeOut",
                }}
                className={`h-full ${isThirdOnTablet}`}
              >
                <SpotlightCard className="flex h-full flex-col p-5 sm:p-6">
                  {/* Live looping animated SVG diagram */}
                  <PillarDiagram kind={pillar.id} />

                  {/* Title & icon */}
                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#60a5fa]/30 bg-[#60a5fa]/12 text-[#60a5fa] shadow-[0_0_20px_-8px_rgba(96,165,250,0.65)]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#f8fafc]">
                      {pillar.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#94a3b8]">
                    {pillar.description}
                  </p>

                  {/* Bottom-pinned tags */}
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#60a5fa]/20 bg-[#60a5fa]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#93c5fd]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
