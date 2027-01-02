import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { NowSection } from "@/components/NowSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { TechSection } from "@/components/TechSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StarfieldCanvas } from "@/components/StarfieldCanvas";
import { AchievementsSection } from "@/components/AchievementsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />
        <AboutSection />
        <NowSection />
        <ExperienceSection />
        <TechSection />
        <ProjectsSection />

        {/* Deep-space twinkling starfield zone spanning Achievements → Contact → Footer */}
        <div className="relative overflow-hidden">
          <StarfieldCanvas />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0b1220] to-transparent"
          />

          <AchievementsSection />
          <ContactSection />
          <Footer />
        </div>
      </main>
    </>
  );
}
