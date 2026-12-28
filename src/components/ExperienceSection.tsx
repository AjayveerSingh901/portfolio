"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight, MapPin } from "lucide-react";
import { EXPERIENCE } from "@/data/experience";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="CAREER"
          title="Experience"
          subtitle="Independent client & product builds alongside on-site startup full-stack engineering."
        />

        <div className="relative mt-10 sm:mt-12">
          {/* Desktop layout: Date rail | Continuous glowing timeline spine | Card */}
          <div>
            {EXPERIENCE.map((item, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === EXPERIENCE.length - 1;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-[28px_1fr] gap-x-5 sm:grid-cols-[44px_1fr] sm:gap-x-6 lg:grid-cols-[190px_44px_1fr] lg:gap-x-8"
                >
                  {/* Left Date Rail (desktop only) */}
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className={`hidden pt-5 text-right lg:block ${
                      isLast ? "" : "pb-8 sm:pb-10"
                    }`}
                  >
                    <p className="font-mono text-sm font-medium text-[#e2e8f0]">
                      {item.dateRange}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#94a3b8]">
                      {item.duration} · {item.mode}
                    </p>
                  </motion.div>

                  {/* Seamless continuous vertical timeline spine + pulsing node */}
                  <div className="relative flex flex-col items-center">
                    <div
                      aria-hidden="true"
                      className={`absolute w-[2px] rounded-full bg-gradient-to-b from-[#60a5fa] via-[#93c5fd]/85 to-[#60a5fa]/45 shadow-[0_0_12px_rgba(96,165,250,0.65)] ${
                        isFirst ? "top-9" : "top-0"
                      } ${isLast ? "h-10" : "bottom-0"}`}
                    />
                    <div className="relative z-10 mt-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#60a5fa]/60 bg-[#0b1220] text-[#60a5fa] shadow-[0_0_24px_-4px_rgba(96,165,250,0.85)] sm:h-11 sm:w-11">
                      <span
                        aria-hidden="true"
                        className="animate-pulse-ring absolute inset-0 rounded-full border border-[#60a5fa]/50"
                      />
                      <Briefcase className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Experience card */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      delay: idx * 0.08,
                      duration: 0.45,
                      ease: "easeOut",
                    }}
                    className={isLast ? "" : "pb-8 sm:pb-10"}
                  >
                    <SpotlightCard className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-xl font-bold tracking-tight text-[#f8fafc] sm:text-2xl">
                            {item.role}
                          </h3>
                          <p className="mt-1 font-display text-base font-medium text-[#93c5fd]">
                            {item.company}
                          </p>
                        </div>
                        <span className="inline-flex items-center rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/12 px-3 py-1 font-mono text-[11px] font-medium text-[#93c5fd]">
                          {item.employmentType}
                        </span>
                      </div>

                      {/* Meta chips (date shown on tablet/mobile; location shown everywhere) */}
                      <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#94a3b8]">
                        <span className="inline-flex items-center gap-1.5 lg:hidden">
                          <Calendar className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                          {item.dateRange} · {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                          {item.location} · {item.mode}
                        </span>
                      </div>

                      <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                        {item.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#cbd5e1]"
                          >
                            <ChevronRight
                              className="mt-1 h-4 w-4 shrink-0 text-[#60a5fa]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
