"use client";

import { useId } from "react";
import { motion } from "framer-motion";

interface BrandMarkProps {
  className?: string;
}

/**
 * Original hand-crafted cool-dev emoji mascot logo for Ajayveer Singh.
 * Matches Deep Midnight Navy & Cool Sky Blue with a warm amber spark accent.
 */
export function BrandMark({ className = "h-9 w-9" }: BrandMarkProps) {
  const gradId = useId();

  return (
    <motion.span
      whileHover={{ rotate: [0, -8, 10, -4, 0], scale: 1.08 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-xl bg-[radial-gradient(circle_at_35%_30%,rgba(96,165,250,0.22),rgba(17,28,51,0.9))] p-0.5 ring-1 ring-[#60a5fa]/35 shadow-[0_0_20px_-6px_rgba(96,165,250,0.7)] ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" fill="none" className="h-full w-full">
        {/* Soft face disc with warm friendly amber-gold gradient */}
        <defs>
          <radialGradient id={gradId} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="65%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </radialGradient>
        </defs>
        <circle cx="20" cy="20.5" r="14.5" fill={`url(#${gradId})`} />
        {/* Tiny cheek blush */}
        <ellipse cx="11.5" cy="23.5" rx="2.4" ry="1.3" fill="#F97316" opacity="0.28" />
        <ellipse cx="28.5" cy="23.5" rx="2.4" ry="1.3" fill="#F97316" opacity="0.28" />

        {/* Cool dev sky-blue-rimmed glasses */}
        <rect
          x="9.5"
          y="14.2"
          width="8.8"
          height="6.4"
          rx="2.3"
          fill="#0B1220"
          stroke="#60A5FA"
          strokeWidth="1.25"
        />
        <rect
          x="21.7"
          y="14.2"
          width="8.8"
          height="6.4"
          rx="2.3"
          fill="#0B1220"
          stroke="#60A5FA"
          strokeWidth="1.25"
        />
        <path d="M18.3 17.2H21.7" stroke="#60A5FA" strokeWidth="1.35" strokeLinecap="round" />
        {/* Glass reflection shine */}
        <path
          d="M11.6 15.9L14.2 18.8"
          stroke="#93C5FD"
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M23.8 15.9L26.4 18.8"
          stroke="#93C5FD"
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Friendly confident smile */}
        <path
          d="M14.2 25.3C15.8 28 24.2 28 25.8 25.3"
          stroke="#0B1220"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Tiny floating sky-blue sparkle top-right */}
        <path
          d="M33.2 5.2L34.1 7.6L36.5 8.5L34.1 9.4L33.2 11.8L32.3 9.4L29.9 8.5L32.3 7.6L33.2 5.2Z"
          fill="#60A5FA"
        />
      </svg>
    </motion.span>
  );
}
