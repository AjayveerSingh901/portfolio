"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronRight,
  Cpu,
  FolderGit2,
  Mail,
  Menu,
  Search,
  User,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BrandMark } from "@/components/BrandMark";
import { CommandPalette } from "@/components/CommandPalette";
import { ResumeButton } from "@/components/ResumeButton";
import { SocialIcon } from "@/components/SocialIcon";

const NAV_LINKS = [
  { id: "about", label: "About", hint: "Intro & focus", icon: User },
  { id: "now", label: "Now", hint: "Workflow & active", icon: Activity },
  { id: "experience", label: "Experience", hint: "Freelance & startup", icon: Briefcase },
  { id: "tech", label: "Tech", hint: "Core stack", icon: Cpu },
  { id: "projects", label: "Projects", hint: "4 public builds", icon: FolderGit2 },
  { id: "achievements", label: "Achievements", hint: "Proof & B.Sc.", icon: Award },
  { id: "contact", label: "Contact", hint: "Let's connect", icon: Mail },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const isNearBottom = () =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 40;

    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      if (window.scrollY < 160) {
        setActiveId("");
        return;
      }
      if (isNearBottom()) {
        setActiveId("contact");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setActiveId("contact");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMobileOpen(false);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const githubUrl = PROFILE.socials[0].href;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#0b1220]/88 backdrop-blur-xl shadow-[0_14px_38px_-20px_rgba(2,6,23,0.95)]"
          : "border-b border-transparent bg-[#0b1220]/35 backdrop-blur-sm"
      }`}
    >
      {/* 3px gradient scroll-progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="gradient-bar pointer-events-none absolute inset-x-0 top-0 h-[3px]"
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:h-[68px] lg:px-10"
      >
        {/* Custom emoji mascot logo + wordmark */}
        <a
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1220]"
        >
          <BrandMark className="h-9 w-9" />
          <span className="font-display text-[17px] font-bold tracking-tight text-[#f8fafc]">
            {PROFILE.shortName}{" "}
            <span className="text-[#60a5fa]">Singh</span>
          </span>
        </a>

        {/* Desktop nav links with Framer Motion sliding active underline */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative inline-flex items-center whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] xl:px-2.5 ${
                    isActive
                      ? "text-[#f8fafc]"
                      : "text-[#94a3b8] hover:text-[#e2e8f0]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="gradient-bar absolute inset-x-2 bottom-0.5 h-[2px] rounded-full xl:inset-x-2.5"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA pills */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open quick jump command palette (Ctrl+K)"
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#09101d]/80 px-2.5 font-mono text-[11px] text-[#94a3b8] transition hover:border-[#60a5fa]/55 hover:text-[#e2e8f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] xl:px-3"
          >
            <Search className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
            <span className="hidden xl:inline">⌘K</span>
          </button>
          <ResumeButton
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-[#111c33]/70 px-4 text-xs font-semibold text-[#e2e8f0] transition hover:border-[#60a5fa]/60 hover:bg-[#162442] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
          />
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#60a5fa] px-4 text-xs font-semibold text-[#0b1220] shadow-[0_0_24px_-6px_rgba(96,165,250,0.75)] transition hover:bg-[#93c5fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1220]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile / Tablet hamburger button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#60a5fa]/30 bg-[#111c33]/90 text-[#e2e8f0] shadow-[0_0_18px_-8px_rgba(96,165,250,0.6)] transition hover:border-[#60a5fa] hover:text-[#f8fafc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Upgraded Glassmorphic Command Drawer (mobile & tablet) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="relative overflow-hidden border-t border-[#60a5fa]/20 bg-[#0b1220]/96 backdrop-blur-2xl lg:hidden"
          >
            {/* Ambient radial glow inside drawer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 right-0 h-52 w-52 rounded-full bg-[#60a5fa]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 left-0 h-44 w-44 rounded-full bg-[#3b82f6]/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl space-y-4 px-5 py-5 sm:px-8">
              {/* Header meta row */}
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#60a5fa]/30 bg-[#09101d] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#93c5fd] transition hover:border-[#60a5fa]"
                >
                  <Search className="h-3 w-3 text-[#60a5fa]" aria-hidden="true" />
                  <span>Quick Jump</span>
                </button>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#6ee7b7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                  {PROFILE.shortLocation}
                </span>
              </div>

              {/* Staggered rich nav cards */}
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeId === link.id;
                  const Icon = link.icon;
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.25 }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={() => setMobileOpen(false)}
                        className={`group flex min-h-[58px] items-center gap-3 rounded-xl border p-3 transition-all duration-200 ${
                          isActive
                            ? "border-[#60a5fa]/50 bg-[#162442]/90 shadow-[0_0_24px_-12px_rgba(96,165,250,0.7)]"
                            : "border-white/10 bg-[#111c33]/75 hover:border-[#60a5fa]/35 hover:bg-[#162442]/80"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition ${
                            isActive
                              ? "border-[#60a5fa]/45 bg-[#60a5fa]/20 text-[#93c5fd]"
                              : "border-white/10 bg-[#09101d] text-[#60a5fa] group-hover:border-[#60a5fa]/35"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-[#64748b]">
                              0{idx + 1}
                            </span>
                            <span className="font-display text-sm font-semibold text-[#f8fafc]">
                              {link.label}
                            </span>
                          </div>
                          <p className="truncate font-mono text-[11px] text-[#94a3b8]">
                            {link.hint}
                          </p>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 transition group-hover:translate-x-0.5 ${
                            isActive
                              ? "text-[#60a5fa]"
                              : "text-[#64748b] group-hover:text-[#93c5fd]"
                          }`}
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Action buttons + social quick strip */}
              <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 gap-2.5">
                  <ResumeButton
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#111c33] px-5 text-sm font-semibold text-[#e2e8f0] transition hover:border-[#60a5fa]/60"
                    iconClassName="h-4 w-4 text-[#93c5fd]"
                  />
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="btn-shimmer inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#60a5fa] px-5 text-sm font-semibold text-[#0b1220] shadow-[0_0_22px_-6px_rgba(96,165,250,0.75)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="flex items-center justify-center gap-2 sm:justify-end">
                  {PROFILE.socials.map((social) => {
                    const isExternal = social.href.startsWith("http");
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        {...(isExternal
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        onClick={() => setMobileOpen(false)}
                        aria-label={social.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111c33]/80 text-[#cbd5e1] transition hover:border-[#60a5fa]/60 hover:text-[#60a5fa]"
                      >
                        <SocialIcon id={social.id} className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      </header>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </>
  );
}
