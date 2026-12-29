import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BrandMark } from "@/components/BrandMark";
import { SocialIcon } from "@/components/SocialIcon";

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#tech", label: "Tech" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#070d18]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
        {/* Top row: Brand | Links | Socials */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <BrandMark className="h-9 w-9" />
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

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#94a3b8]">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition hover:text-[#93c5fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] focus-visible:rounded"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {PROFILE.socials.map((social) => {
              const isExternal = social.href.startsWith("http");
              return (
                <a
                  key={social.id}
                  href={social.href}
                  {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#0f172a] text-[#94a3b8] transition hover:border-[#60a5fa]/55 hover:text-[#60a5fa]"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom row: Copyright | Stack | Back to top */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/8 pt-6 font-mono text-[11.5px] text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.name}. Built with precision.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[#7c8ea6]">
              Next.js · TypeScript · Tailwind CSS
            </span>
            <a
              href="#hero"
              className="inline-flex items-center gap-1 text-[#93c5fd] transition hover:text-[#f8fafc]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
