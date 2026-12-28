"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#60a5fa]"
      >
        {eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ delay: 0.06, duration: 0.45, ease: "easeOut" }}
        className="mt-2.5 font-display text-[30px] leading-[1.15] font-bold tracking-[-0.025em] text-[#f8fafc] sm:text-[36px] lg:text-[42px]"
      >
        {title}
        <span className="text-[#60a5fa]">.</span>
      </motion.h2>

      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ delay: 0.14, duration: 0.55, ease: "easeOut" }}
        style={{ transformOrigin: "0% 50%" }}
        className="gradient-bar mt-3.5 h-[3px] w-16 rounded-full"
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ delay: 0.18, duration: 0.45, ease: "easeOut" }}
          className="mt-4 text-[15px] leading-relaxed text-[#94a3b8] sm:text-base"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
