"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { withBasePath } from "@/lib/site";
import { HeroCanvas } from "@/components/HeroCanvas";
import { HeroVisual } from "@/components/HeroVisual";
import { SocialIcon } from "@/components/SocialIcon";

export function Hero() {
  const resumeUrl = withBasePath(PROFILE.resumePath);

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-16px)] flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-24 lg:pb-16"
    >
      {/* Live animated flowing topographic waves + constellation particles */}
      <HeroCanvas />

      {/* Subtle top-left & bottom-fade scrims for crisp WCAG text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(11,18,32,0.68),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/70 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity, kinetic headline, CTAs & socials */}
          <div className="lg:col-span-7">
            {/* Availability status badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#60a5fa]/30 bg-[#111c33]/80 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#34d399]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
              </span>
              <span className="truncate font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#cbd5e1]">
                {PROFILE.shortLocation} · {PROFILE.availability}
              </span>
            </motion.div>

            {/* Kinetic H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.55, ease: "easeOut" }}
              className="mt-5 font-display text-[36px] leading-[1.08] font-bold tracking-[-0.03em] text-[#f8fafc] sm:text-[46px] lg:text-[56px]"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient-animated">{PROFILE.name}</span>
            </motion.h1>

            {/* Role subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.5, ease: "easeOut" }}
              className="mt-4 font-display text-lg font-medium text-[#93c5fd] sm:text-xl"
            >
              {PROFILE.shortHeadline}
            </motion.p>

            {/* Concise intro */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.5, ease: "easeOut" }}
              className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#94a3b8] sm:text-base"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Primary & secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5, ease: "easeOut" }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="btn-shimmer inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#60a5fa] px-6 text-sm font-semibold text-[#0b1220] shadow-[0_0_28px_-6px_rgba(96,165,250,0.85)] transition hover:bg-[#93c5fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1220]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 bg-[#111c33]/70 px-6 text-sm font-semibold text-[#e2e8f0] backdrop-blur-md transition hover:border-[#60a5fa]/60 hover:bg-[#162442] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
              >
                Contact Me
              </a>

              <a
                href={resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm font-medium text-[#cbd5e1] transition hover:border-[#60a5fa]/40 hover:text-[#f8fafc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] lg:border-transparent lg:bg-transparent lg:px-3"
              >
                <span>Resume</span>
                <Download
                  className="h-4 w-4 text-[#93c5fd]"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Social icons row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.45, ease: "easeOut" }}
              className="mt-7 flex items-center gap-3"
            >
              {PROFILE.socials.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={`${social.label} (${social.handle})`}
                    title={`${social.label} — ${social.handle}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111c33]/75 text-[#cbd5e1] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60a5fa]/65 hover:bg-[#162442] hover:text-[#60a5fa] hover:shadow-[0_8px_24px_-10px_rgba(96,165,250,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
                  >
                    <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right column: Interactive 3D-tilt glassmorphic shipped-systems hub */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      {/* Bottom-center bouncing scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="relative z-10 mx-auto mt-10 hidden flex-col items-center gap-2 text-[#94a3b8] transition hover:text-[#93c5fd] sm:mt-12 sm:inline-flex"
      >
        <span className="flex h-9 w-[22px] justify-center rounded-full border border-white/25 p-1">
          <span className="animate-scroll-dot h-2 w-1 rounded-full bg-[#60a5fa]" />
        </span>
      </motion.a>
    </section>
  );
}
