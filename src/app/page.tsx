import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

const PLACEHOLDER_SECTIONS = [
  { id: "about", eyebrow: "INTRODUCTION", title: "Overview.", phase: "Phase 3" },
  { id: "experience", eyebrow: "CAREER", title: "Experience.", phase: "Phase 3" },
  { id: "tech", eyebrow: "CORE STACK", title: "Technologies.", phase: "Phase 4" },
  { id: "projects", eyebrow: "SELECTED WORK", title: "Projects.", phase: "Phase 5" },
  {
    id: "achievements",
    eyebrow: "PROOF & BACKGROUND",
    title: "Achievements & Education.",
    phase: "Phase 6",
  },
  { id: "contact", eyebrow: "GET IN TOUCH", title: "Contact.", phase: "Phase 7" },
] as const;

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />

        {/* Temporary Phase 2 scroll-spy anchors (replaced section-by-section in Phases 3–7) */}
        <div className="mx-auto max-w-6xl space-y-6 px-5 pb-24 sm:px-8 lg:px-10">
          {PLACEHOLDER_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-2xl border border-dashed border-white/12 bg-[#0f172a]/45 p-8 sm:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#60a5fa]">
                {section.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#f8fafc] sm:text-3xl">
                {section.title}
              </h2>
              <div className="gradient-bar mt-3 h-[3px] w-14 rounded-full" />
              <p className="mt-4 text-sm text-[#94a3b8]">
                Scheduled for <span className="font-mono text-[#93c5fd]">{section.phase}</span>.
              </p>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
