"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { NOW_ITEMS, PROFILE, WORKFLOW_STEPS } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";

const STEP_ICONS = {
  docs: Layers,
  build: GitBranch,
  review: ShieldCheck,
  test: Smartphone,
  ship: CheckCircle2,
} as const;

const TONE_STYLES = {
  active: {
    pill: "border-[#60a5fa]/35 bg-[#60a5fa]/12 text-[#93c5fd]",
    dot: "bg-[#60a5fa]",
  },
  shipped: {
    pill: "border-[#34d399]/35 bg-[#34d399]/12 text-[#6ee7b7]",
    dot: "bg-[#34d399]",
  },
  next: {
    pill: "border-white/15 bg-white/[0.05] text-[#cbd5e1]",
    dot: "bg-[#93c5fd]",
  },
} as const;

export function NowSection() {
  const [activeStepId, setActiveStepId] = useState<string>(WORKFLOW_STEPS[0].id);
  const activeStep =
    WORKFLOW_STEPS.find((step) => step.id === activeStepId) ?? WORKFLOW_STEPS[0];

  return (
    <section
      id="now"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle cool ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/4 -z-10 h-72 w-[680px] max-w-[90vw] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.08),transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="PROCESS & FOCUS"
          title="How I Work"
          subtitle={PROFILE.buildPhilosophy}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive 5-Step Engineering Workflow (Idea A) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#93c5fd]">
                  <GitBranch className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                  <span>Engineering Workflow</span>
                </span>
                <span className="font-mono text-[10.5px] text-[#94a3b8]">
                  Tap any step for proof
                </span>
              </div>

              {/* 5 clickable workflow step buttons */}
              <div
                role="tablist"
                aria-label="Engineering workflow steps"
                className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
              >
                {WORKFLOW_STEPS.map((item, idx) => {
                  const isActive = item.id === activeStep.id;
                  const Icon =
                    STEP_ICONS[item.id as keyof typeof STEP_ICONS] ?? Sparkles;
                  return (
                    <button
                      key={item.id}
                      id={`workflow-tab-${item.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls="workflow-tabpanel"
                      onClick={() => setActiveStepId(item.id)}
                      className={`group relative flex min-h-[84px] flex-col items-start justify-between rounded-xl border p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] ${
                        idx === WORKFLOW_STEPS.length - 1
                          ? "col-span-2 sm:col-span-1"
                          : ""
                      } ${
                        isActive
                          ? "border-[#60a5fa]/65 bg-[#162849] shadow-[0_0_24px_-10px_rgba(96,165,250,0.8)]"
                          : "border-white/10 bg-[#09101d]/85 hover:border-[#60a5fa]/40 hover:bg-[#111c33]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10.5px] font-medium ${
                            isActive ? "text-[#93c5fd]" : "text-[#7c8ea6]"
                          }`}
                        >
                          {item.step}
                        </span>
                        <Icon
                          className={`h-3.5 w-3.5 transition ${
                            isActive
                              ? "text-[#60a5fa]"
                              : "text-[#64748b] group-hover:text-[#93c5fd]"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <span
                        className={`font-display text-[13px] font-semibold leading-tight ${
                          isActive ? "text-[#f8fafc]" : "text-[#cbd5e1]"
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active step real-world proof panel */}
              <div className="mt-5 flex-1 rounded-xl border border-[#60a5fa]/25 bg-[#09101d]/90 p-4 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    id="workflow-tabpanel"
                    role="tabpanel"
                    aria-labelledby={`workflow-tab-${activeStep.id}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#60a5fa]/35 bg-[#60a5fa]/12 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#93c5fd]">
                        Step {activeStep.step}
                      </span>
                      <h3 className="font-display text-base font-semibold text-[#f8fafc]">
                        {activeStep.title}
                      </h3>
                      <span className="text-xs text-[#94a3b8]">
                        — {activeStep.summary}
                      </span>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#cbd5e1]">
                      {activeStep.proof}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right: Currently Building Live Focus */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.08, duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#93c5fd]">
                  <Activity className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                  <span>Currently Building</span>
                </span>
                <span className="font-mono text-[10.5px] text-[#94a3b8]">
                  Jan 2027
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {NOW_ITEMS.map((item) => {
                  const style = TONE_STYLES[item.tone];
                  return (
                    <li
                      key={item.id}
                      className="rounded-xl border border-white/10 bg-[#09101d]/85 p-3.5 transition-colors hover:border-[#60a5fa]/35"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 font-display text-sm font-semibold text-[#f8fafc] transition hover:text-[#93c5fd]"
                          >
                            <span>{item.title}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-[#60a5fa] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <span className="font-display text-sm font-semibold text-[#f8fafc]">
                            {item.title}
                          </span>
                        )}

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${style.pill}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                            aria-hidden="true"
                          />
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-[#94a3b8]">
                        {item.detail}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
