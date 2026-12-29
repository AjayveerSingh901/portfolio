"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { ACHIEVEMENTS, EDUCATION } from "@/data/achievements";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";

const FOCUS_AREAS = ["Full-Stack", "Mobile", "AI & ML", "DSA"] as const;

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle deep-space sky-blue ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/3 -z-10 h-80 w-[680px] max-w-[90vw] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.09),transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="PROOF & BACKGROUND"
          title="Achievements & Education"
          subtitle="Verifiable engineering releases backed by live deployments, passing tests, and academic foundations."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: 3 verifiable shipped proof cards */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {ACHIEVEMENTS.map((item, idx) => {
              const inner = (
                <SpotlightCard className="group flex h-full items-start gap-4 p-5 sm:p-6">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#60a5fa]/30 bg-[#60a5fa]/12 text-[#60a5fa] shadow-[0_0_22px_-8px_rgba(96,165,250,0.75)] transition group-hover:scale-105 group-hover:border-[#60a5fa]/55">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#f8fafc] transition-colors group-hover:text-[#93c5fd]">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-[#60a5fa]/28 bg-[#60a5fa]/12 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#93c5fd]">
                          {item.badge}
                        </span>
                        {item.href && (
                          <ArrowUpRight
                            className="h-4 w-4 text-[#64748b] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60a5fa]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#94a3b8]">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              );

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.45,
                    ease: "easeOut",
                  }}
                  className="flex-1"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right column: Education spotlight card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.16, duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
              {/* Subtle corner glow inside Education card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#60a5fa]/15 blur-2xl"
              />

              <div className="relative flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#60a5fa]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Education
                </span>
                <span className="inline-flex items-center rounded-full border border-[#34d399]/35 bg-[#34d399]/12 px-3 py-1 font-mono text-[11px] font-semibold text-[#6ee7b7]">
                  {EDUCATION.grade}
                </span>
              </div>

              <div className="relative mt-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#60a5fa]/35 bg-[#09101d] text-[#60a5fa] shadow-[0_0_28px_-8px_rgba(96,165,250,0.85)]">
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </div>

              <h3 className="relative mt-5 font-display text-2xl font-bold tracking-tight text-[#f8fafc]">
                {EDUCATION.degree}
              </h3>
              <p className="relative mt-1.5 flex items-center gap-1.5 font-display text-base font-medium text-[#93c5fd]">
                <MapPin className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />
                {EDUCATION.institution}
              </p>

              <div className="relative mt-5 space-y-2.5 border-t border-white/10 pt-5 font-mono text-xs text-[#94a3b8]">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                    Duration
                  </span>
                  <span className="text-[#e2e8f0]">{EDUCATION.dateRange}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Program</span>
                  <span className="text-[#e2e8f0]">{EDUCATION.level}</span>
                </div>
              </div>

              {/* Core Focus tags pinned to bottom */}
              <div className="relative mt-auto pt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#64748b]">
                  Core Focus
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {FOCUS_AREAS.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-[#60a5fa]/22 bg-[#60a5fa]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#93c5fd]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
