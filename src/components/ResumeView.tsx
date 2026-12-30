"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Globe,
  GraduationCap,
  LayoutTemplate,
  Mail,
  MapPin,
  Printer,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EXPERIENCE } from "@/data/experience";
import { SKILL_GROUPS } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import { EDUCATION } from "@/data/achievements";
import { BrandMark } from "@/components/BrandMark";

const SUMMARY =
  "Full-Stack and Mobile Developer focused on shipping end-to-end web platforms, Android mobile applications, and AI-powered media workflows. Strong foundation in TypeScript, React, Next.js, React Native (Expo), Node.js, MongoDB, SQLite, and AWS S3—committed to clean UX, predictable state, and automated testing.";

export function ResumeView() {
  const [atsMode, setAtsMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = (msg: string) => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      showToast("Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleToggleAts = () => {
    setAtsMode((prev) => {
      const next = !prev;
      showToast(
        next ? "ATS single-column view enabled" : "Styled portfolio view enabled"
      );
      return next;
    });
  };

  const handlePrint = () => {
    if (!atsMode) {
      setAtsMode(true);
      window.setTimeout(() => window.print(), 120);
      return;
    }
    window.print();
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        atsMode ? "bg-[#f1f5f9] text-[#0f172a]" : "bg-[#0b1220] text-[#e2e8f0]"
      }`}
    >
      {/* Top navigation bar (hidden on print) */}
      <header
        className={`print-hide sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
          atsMode
            ? "border-slate-300 bg-white/90 text-slate-900"
            : "border-white/10 bg-[#0b1220]/88 text-[#e2e8f0]"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] ${
              atsMode
                ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                : "text-[#cbd5e1] hover:bg-white/5 hover:text-[#f8fafc]"
            }`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] sm:flex">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                atsMode ? "bg-slate-900" : "bg-[#60a5fa]"
              }`}
            />
            <span className={atsMode ? "text-slate-600" : "text-[#93c5fd]"}>
              {atsMode ? "ATS Plain Mode" : "Interactive Resume"}
            </span>
          </div>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] ${
              atsMode
                ? "border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                : "border-[#60a5fa]/35 bg-[#111c33] text-[#93c5fd] hover:border-[#60a5fa]"
            }`}
          >
            <span>Drive PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Main resume canvas (generous pb-32 so bottom floating pill never overlaps text) */}
      <main className="mx-auto max-w-5xl px-4 pt-8 pb-32 sm:px-8 sm:pt-10 print:p-0">
        {atsMode ? (
          <AtsResumeSheet />
        ) : (
          <StyledResumeSheet onCopyEmail={handleCopyEmail} copied={copied} />
        )}
      </main>

      {/* Subtle status toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="print-hide fixed bottom-22 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#60a5fa]/35 bg-[#0f192d]/95 px-4 py-1.5 font-mono text-xs text-[#e2e8f0] shadow-xl backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating bottom action toolbar (hidden on print) */}
      <div className="print-hide fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
        <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0f172a]/92 p-1.5 shadow-[0_20px_50px_-14px_rgba(2,6,23,0.95)] backdrop-blur-xl sm:gap-2">
          <button
            type="button"
            onClick={handleToggleAts}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] ${
              atsMode
                ? "bg-[#60a5fa] text-[#0b1220]"
                : "text-[#e2e8f0] hover:bg-white/10"
            }`}
          >
            {atsMode ? (
              <>
                <LayoutTemplate className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Styled View</span>
                <span className="sm:hidden">Styled</span>
              </>
            ) : (
              <>
                <FileText className="h-3.5 w-3.5 text-[#93c5fd]" aria-hidden="true" />
                <span>ATS View</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-[#e2e8f0] transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#34d399]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#93c5fd]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{copied ? "Copied!" : "Copy Email"}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="btn-shimmer inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#60a5fa] px-4 text-xs font-semibold text-[#0b1220] shadow-[0_0_22px_-6px_rgba(96,165,250,0.85)] transition hover:bg-[#93c5fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* Styled Deep Midnight Navy 2-column interactive dossier */
function StyledResumeSheet({
  onCopyEmail,
  copied,
}: {
  onCopyEmail: () => void;
  copied: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="resume-print-sheet overflow-hidden rounded-2xl border border-[#60a5fa]/25 bg-[#0f192d] shadow-[0_32px_90px_-30px_rgba(2,6,23,0.95)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left main column (~68%) */}
        <div className="space-y-8 p-6 sm:p-9 lg:col-span-8">
          {/* Header */}
          <div className="border-b border-white/10 pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#60a5fa]">
              {PROFILE.shortLocation} · {PROFILE.availability}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f8fafc] sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="mt-1.5 font-display text-base font-medium text-[#93c5fd] sm:text-lg">
              {PROFILE.shortHeadline}
            </p>
            <p className="mt-4 rounded-xl border border-white/10 bg-[#09101d]/80 p-4 text-sm leading-relaxed text-[#cbd5e1]">
              {SUMMARY}
            </p>
          </div>

          {/* 01 Experience */}
          <section>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-[#60a5fa]">01</span>
              <h2 className="font-display text-xl font-bold text-[#f8fafc]">
                Experience
              </h2>
              <span className="h-[1px] flex-1 bg-white/10" />
            </div>

            <div className="mt-5 space-y-5">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-[#0b1528]/80 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-[#f8fafc] sm:text-lg">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-[#93c5fd]">
                        {item.company} · {item.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#94a3b8]">
                      {item.dateRange}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-[#cbd5e1] list-disc marker:text-[#60a5fa]">
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 02 Projects */}
          <section>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-[#60a5fa]">02</span>
              <h2 className="font-display text-xl font-bold text-[#f8fafc]">
                Shipped Projects
              </h2>
              <span className="h-[1px] flex-1 bg-white/10" />
            </div>

            <div className="mt-5 space-y-4">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-white/10 bg-[#0b1528]/80 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-[#f8fafc]">
                        {project.title}{" "}
                        <span className="font-sans text-xs font-normal text-[#94a3b8]">
                          — {project.subtitle}
                        </span>
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-[#94a3b8]">
                      {project.timeline}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-[11px] text-[#60a5fa]">
                    {project.stack.join(" · ")}
                  </p>

                  <ul className="mt-2.5 space-y-1 pl-4 text-[13.5px] leading-relaxed text-[#cbd5e1] list-disc marker:text-[#60a5fa]">
                    {project.highlights.slice(0, 3).map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#93c5fd] hover:underline"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#cbd5e1] hover:text-[#93c5fd] hover:underline"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                    {project.apkUrl && (
                      <a
                        href={project.apkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#6ee7b7] hover:underline"
                      >
                        <span>APK v1.0.0</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 03 Education */}
          <section>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-[#60a5fa]">03</span>
              <h2 className="font-display text-xl font-bold text-[#f8fafc]">
                Education
              </h2>
              <span className="h-[1px] flex-1 bg-white/10" />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b1528]/80 p-4 sm:p-5">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#60a5fa]/30 bg-[#60a5fa]/12 text-[#60a5fa]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#f8fafc]">
                    {EDUCATION.degree}
                  </h3>
                  <p className="text-sm text-[#93c5fd]">{EDUCATION.institution}</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-xs text-[#e2e8f0]">
                  {EDUCATION.dateRange}
                </p>
                <span className="mt-1 inline-flex rounded-full border border-[#34d399]/35 bg-[#34d399]/12 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#6ee7b7]">
                  {EDUCATION.grade}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Navy/Sky accent sidebar (~32%) */}
        <aside className="flex flex-col gap-7 border-t border-white/10 bg-[#091224] p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
          <div className="flex items-center gap-3">
            <BrandMark className="h-12 w-12" />
            <div>
              <p className="font-display text-base font-bold text-[#f8fafc]">
                {PROFILE.shortName}{" "}
                <span className="text-[#60a5fa]">Singh</span>
              </p>
              <p className="font-mono text-[11px] text-[#94a3b8]">
                {PROFILE.tagline}
              </p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#60a5fa]">
              Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li className="flex items-center gap-2 text-[#cbd5e1]">
                <MapPin className="h-4 w-4 shrink-0 text-[#60a5fa]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="flex w-full items-center gap-2 text-left text-[#e2e8f0] transition hover:text-[#93c5fd]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#60a5fa]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                  <span className="ml-auto font-mono text-[10px] text-[#60a5fa]">
                    {copied ? "✓" : "Copy"}
                  </span>
                </button>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 shrink-0 text-[#60a5fa]" aria-hidden="true" />
                <a
                  href={PROFILE.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-[#93c5fd] hover:underline"
                >
                  Portfolio ↗
                </a>
              </li>
              {PROFILE.socials
                .filter((s) => s.id !== "email")
                .map((social) => (
                  <li key={social.id} className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#94a3b8]">{social.label}</span>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate font-mono text-[#e2e8f0] hover:text-[#60a5fa] hover:underline"
                    >
                      {social.handle} ↗
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          {/* Skills grouped */}
          <div className="space-y-4 border-t border-white/10 pt-6">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#60a5fa]">
              Technical Stack
            </h3>
            {SKILL_GROUPS.map((group) => (
              <div key={group.id}>
                <p className="font-mono text-[10.5px] font-medium text-[#93c5fd]">
                  {group.label}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill.key}
                      className="rounded-md border border-white/10 bg-[#111c33] px-2 py-0.5 font-mono text-[10.5px] text-[#e2e8f0]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Quick highlights */}
          <div className="mt-auto border-t border-white/10 pt-6">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#60a5fa]">
              Core Focus
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {[
                "Full-Stack Web",
                "React Native",
                "AI & Video Pipelines",
                "SQLite & MongoDB",
                "AWS S3 & CI",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/12 px-2.5 py-0.5 font-mono text-[10.5px] text-[#93c5fd]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </motion.article>
  );
}

/* Crisp single-column black-on-white ATS Resume view */
function AtsResumeSheet() {
  return (
    <article className="resume-print-sheet mx-auto max-w-[820px] rounded-xl border border-slate-300 bg-white p-7 text-[#0f172a] shadow-lg sm:p-10">
      <header className="border-b-2 border-[#0b1220] pb-3">
        <h1 className="text-2xl font-bold tracking-tight text-[#0b1220] sm:text-3xl">
          {PROFILE.name}
        </h1>
        <p className="mt-0.5 text-sm font-semibold text-[#1d4ed8]">
          {PROFILE.shortHeadline}
        </p>
        <p className="mt-2 flex flex-wrap gap-x-2 gap-y-0.5 text-xs text-slate-700">
          <span>{PROFILE.location}</span>
          <span>|</span>
          <a href={`mailto:${PROFILE.email}`} className="underline">
            {PROFILE.email}
          </a>
          <span>|</span>
          <a
            href={PROFILE.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            github.com/AjayveerSingh901
          </a>
          <span>|</span>
          <a
            href={PROFILE.socials[1].href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            linkedin.com/in/ajayveersingh901
          </a>
          <span>|</span>
          <a
            href={PROFILE.socials[2].href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            x.com/darkspecterK
          </a>
          <span>|</span>
          <a
            href={PROFILE.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Portfolio
          </a>
        </p>
      </header>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-[#0b1220]">
          Summary
        </h2>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-800">
          {SUMMARY}
        </p>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-[#0b1220]">
          Technical Skills
        </h2>
        <div className="mt-1.5 space-y-1 text-[12.5px] text-slate-800">
          {SKILL_GROUPS.map((group) => (
            <p key={group.id}>
              <strong className="text-[#0b1220]">{group.label}:</strong>{" "}
              {group.items.map((s) => s.name).join(", ")}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-[#0b1220]">
          Projects
        </h2>
        <div className="mt-2 space-y-3">
          {PROJECTS.map((project) => (
            <div key={project.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[13px] font-bold text-[#0b1220]">
                  {project.title} — {project.subtitle}
                </h3>
                <span className="text-[11.5px] text-slate-600">
                  {project.timeline}
                </span>
              </div>
              <p className="text-[11.5px] italic text-slate-700">
                {project.stack.join(", ")}
              </p>
              <p className="text-[11.5px] text-[#1d4ed8]">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Live
                </a>
                {" · "}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  GitHub
                </a>
                {project.apkUrl && (
                  <>
                    {" · "}
                    <a
                      href={project.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      APK v1.0.0
                    </a>
                  </>
                )}
              </p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[12px] leading-snug text-slate-800">
                {project.highlights.slice(0, 3).map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-[#0b1220]">
          Experience
        </h2>
        <div className="mt-2 space-y-2.5">
          {EXPERIENCE.map((item) => (
            <div key={item.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[13px] font-bold text-[#0b1220]">
                  {item.role} — {item.company}
                </h3>
                <span className="text-[11.5px] text-slate-600">
                  {item.dateRange} | {item.mode}
                </span>
              </div>
              <p className="text-[11.5px] text-slate-600">{item.location}</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[12px] leading-snug text-slate-800">
                {item.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-[#0b1220]">
          Education
        </h2>
        <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
          <p>
            <strong className="text-[#0b1220]">{EDUCATION.degree}</strong> —{" "}
            {EDUCATION.institution}
          </p>
          <p className="text-[11.5px] text-slate-700">
            {EDUCATION.dateRange} |{" "}
            <strong className="text-[#0b1220]">{EDUCATION.grade}</strong>
          </p>
        </div>
      </section>
    </article>
  );
}
