"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Cpu,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Search,
  User,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

interface CommandItem {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  keywords: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const goSection = (hash: string) => {
      onClose();
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/${hash}`);
      }
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      {
        id: "nav-hero",
        group: "Navigate",
        label: "Home / Top",
        hint: "Hero",
        icon: Home,
        keywords: "top hero start",
        run: () => goSection("#hero"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About & Overview",
        hint: "#about",
        icon: User,
        keywords: "about overview pillars diagrams",
        run: () => goSection("#about"),
      },
      {
        id: "nav-now",
        group: "Navigate",
        label: "How I Work & Now",
        hint: "#now",
        icon: Activity,
        keywords: "now working style process workflow orvio rag active",
        run: () => goSection("#now"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Experience Timeline",
        hint: "#experience",
        icon: Briefcase,
        keywords: "experience career freelance tech titans",
        run: () => goSection("#experience"),
      },
      {
        id: "nav-tech",
        group: "Navigate",
        label: "Tech Stack",
        hint: "#tech",
        icon: Cpu,
        keywords: "tech skills languages python c typescript react",
        run: () => goSection("#tech"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Projects Showcase",
        hint: "#projects",
        icon: FolderGit2,
        keywords: "projects work apps portfolio",
        run: () => goSection("#projects"),
      },
      {
        id: "nav-achievements",
        group: "Navigate",
        label: "Achievements & Education",
        hint: "#achievements",
        icon: Award,
        keywords: "achievements education bsc mjpru degree",
        run: () => goSection("#achievements"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact & 3D Globe",
        hint: "#contact",
        icon: Mail,
        keywords: "contact email message globe noida",
        run: () => goSection("#contact"),
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: "Projects" as const,
        label: project.liveUrl
          ? `${project.title} — Live Demo`
          : `${project.title} — GitHub Source`,
        hint: project.categories.join(" · "),
        icon: ArrowUpRight,
        keywords: `${project.title} ${project.subtitle} ${project.stack.join(" ")}`,
        run: () => openExternal(project.liveUrl ?? project.repoUrl),
      })),
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Interactive Resume",
        hint: "Styled + ATS + PDF",
        icon: FileText,
        keywords: "resume cv pdf ats download print",
        run: () => {
          onClose();
          router.push("/resume/");
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: copied ? "Email Copied!" : "Copy Email Address",
        hint: PROFILE.email,
        icon: copied ? Check : Copy,
        keywords: "copy email mail contact gmail",
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 650);
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "@AjayveerSingh901",
        icon: ArrowUpRight,
        keywords: "github repos code source",
        run: () => openExternal(PROFILE.socials[0].href),
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "ajayveersingh901",
        icon: ArrowUpRight,
        keywords: "linkedin profile connect",
        run: () => openExternal(PROFILE.socials[1].href),
      },
      {
        id: "act-drive-resume",
        group: "Actions",
        label: "View Resume PDF on Google Drive",
        hint: "External preview",
        icon: ArrowUpRight,
        keywords: "google drive pdf resume backup",
        run: () => openExternal(PROFILE.resumeUrl),
      },
    ];
  }, [copied, onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].run();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [filtered, onClose, open, safeIndex]);

  const groups: CommandItem["group"][] = ["Navigate", "Projects", "Actions"];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick jump command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-[#050a14]/78 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#60a5fa]/35 bg-[#0f192d] shadow-[0_32px_90px_-20px_rgba(2,6,23,0.98)]"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-[#60a5fa]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to a section, project, resume, or action..."
                className="w-full bg-transparent text-sm text-[#f8fafc] placeholder-[#7c8ea6] focus:outline-none"
              />
              <kbd className="hidden rounded border border-white/15 bg-[#09101d] px-1.5 py-0.5 font-mono text-[10px] text-[#94a3b8] sm:inline">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[56vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-[#94a3b8]">
                  No matching commands for &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filtered.filter(
                    (item) => item.group === groupName
                  );
                  if (!groupItems.length) return null;
                  return (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <p className="px-3 pt-2 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#60a5fa]">
                        {groupName}
                      </p>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isActive = globalIdx === safeIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.run}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                              isActive
                                ? "bg-[#60a5fa]/15 text-[#f8fafc]"
                                : "text-[#cbd5e1] hover:bg-white/5"
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? "text-[#60a5fa]" : "text-[#94a3b8]"
                              }`}
                            />
                            <span className="flex-1 truncate font-medium">
                              {item.label}
                            </span>
                            <span className="shrink-0 font-mono text-[11px] text-[#94a3b8]">
                              {item.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#09101d]/80 px-4 py-2 font-mono text-[10.5px] text-[#94a3b8]">
              <span>↑↓ navigate · ↵ select · esc close</span>
              <span className="text-[#60a5fa]">Quick Jump</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
