import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { EXPERIENCE } from "@/data/experience";
import { EDUCATION } from "@/data/achievements";
import { withBasePath } from "@/lib/site";

export default function HomePage() {
  return (
    <main
      id="main-content"
      className="relative mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-20"
    >
      <div className="rounded-2xl border border-white/10 bg-[#111c33] p-8 shadow-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#60a5fa]">
          Phase 1 Scaffold · Tokens & Data Verified
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-gradient-animated sm:text-5xl">
          {PROFILE.name}
        </h1>
        <div className="gradient-bar mt-4 h-[3px] w-16 rounded-full" />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94a3b8]">
          {PROFILE.shortHeadline} — {PROFILE.location}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#09101d] p-4">
            <p className="font-mono text-xs text-[#60a5fa]">Projects Loaded</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#f8fafc]">
              {PROJECTS.length} Public
            </p>
            <p className="mt-1 text-xs text-[#94a3b8]">
              {PROJECTS.map((p) => p.title).join(" · ")}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#09101d] p-4">
            <p className="font-mono text-xs text-[#60a5fa]">Experience</p>
            <p className="mt-1 font-display text-lg font-bold text-[#f8fafc]">
              {EXPERIENCE[0].company}
            </p>
            <p className="mt-1 text-xs text-[#94a3b8]">
              {EXPERIENCE[0].dateRange}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#09101d] p-4">
            <p className="font-mono text-xs text-[#60a5fa]">Education</p>
            <p className="mt-1 font-display text-lg font-bold text-[#f8fafc]">
              {EDUCATION.degree}
            </p>
            <p className="mt-1 text-xs text-[#94a3b8]">
              {EDUCATION.institution} · {EDUCATION.grade}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={withBasePath(PROFILE.resumePath)}
            download={PROFILE.resumeFilename}
            className="btn-shimmer inline-flex min-h-[44px] items-center rounded-full bg-[#60a5fa] px-5 text-sm font-semibold text-[#0b1220] transition hover:bg-[#93c5fd]"
          >
            Download Resume PDF ↓
          </a>
          <a
            href={PROFILE.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 text-sm font-medium text-[#e2e8f0] transition hover:border-[#60a5fa]"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </main>
  );
}
