"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface ResumeButtonProps {
  className?: string;
  iconClassName?: string;
}

export function ResumeButton({
  className = "",
  iconClassName = "h-3.5 w-3.5 text-[#93c5fd]",
}: ResumeButtonProps) {
  const [showNotice, setShowNotice] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (PROFILE.resumeUrl) {
    return (
      <a
        href={PROFILE.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <span>Resume</span>
        <ArrowUpRight className={iconClassName} aria-hidden="true" />
      </a>
    );
  }

  const handleClick = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setShowNotice(true);
    timerRef.current = window.setTimeout(() => setShowNotice(false), 4500);
  };

  const handleClose = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setShowNotice(false);
  };

  return (
    <>
      <button type="button" onClick={handleClick} className={className}>
        <span>Resume</span>
        <ArrowUpRight className={iconClassName} aria-hidden="true" />
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {showNotice && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="fixed bottom-6 left-1/2 z-[100] flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-[#60a5fa]/45 bg-[#0f192d]/96 px-4 py-3 text-xs text-[#e2e8f0] shadow-[0_20px_50px_-14px_rgba(2,6,23,0.95)] backdrop-blur-xl sm:text-sm"
              >
                <span className="flex-1 text-center">
                  Resume link coming soon —{" "}
                  <a
                    href={`mailto:${PROFILE.email}?subject=Resume%20Request`}
                    className="font-semibold text-[#93c5fd] underline underline-offset-2 hover:text-[#f8fafc]"
                  >
                    email me
                  </a>{" "}
                  for a copy.
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Dismiss notice"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#94a3b8] transition hover:bg-white/10 hover:text-[#f8fafc]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
