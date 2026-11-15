"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Wraps a word and draws a hand-made green loop around it when scrolled into view. */
export function Circled({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="relative">{children}</span>
      <svg
        viewBox="0 0 160 70"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] overflow-visible"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M82 6C40 3 6 17 8 36c2 19 38 29 80 26 42-3 68-16 62-34C145 12 110 4 70 8"
          stroke="currentColor"
          className="text-accent"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: "easeInOut", delay: 0.3 }}
        />
      </svg>
    </span>
  );
}
