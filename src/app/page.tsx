import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { TechSection } from "@/components/TechSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StarfieldCanvas } from "@/components/StarfieldCanvas";
import { AchievementsSection } from "@/components/AchievementsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <TechSection />
        <ProjectsSection />

        {/* Deep-space twinkling starfield zone spanning Achievements → Contact */}
        <div className="relative overflow-hidden">
          <StarfieldCanvas />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0b1220] to-transparent"
          />

          <AchievementsSection />

          {/* Temporary placeholder for Phase 7 */}
          <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 sm:px-8 lg:px-10">
            <section
              id="contact"
              className="scroll-mt-24 rounded-2xl border border-dashed border-white/12 bg-[#0f172a]/55 p-8 backdrop-blur-sm sm:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#60a5fa]">
                GET IN TOUCH
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#f8fafc] sm:text-3xl">
                Contact.
              </h2>
              <div className="gradient-bar mt-3 h-[3px] w-14 rounded-full" />
              <p className="mt-4 text-sm text-[#94a3b8]">
                Scheduled for{" "}
                <span className="font-mono text-[#93c5fd]">Phase 7</span>{" "}
                (copy-email, form, interactive 3D dotted globe pinned to Noida,
                India &amp; Footer).
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
