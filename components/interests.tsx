"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

const icons = [
  {
    name: "Movies",
    tilt: -12,
    art: (
      <Svg>
        <path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9Z" />
        <path d="m4 10-.6-3.3a1 1 0 0 1 .8-1.2l13.3-2.4a1 1 0 0 1 1.2.8L19.2 7 4 10Z" />
        <path d="m8.5 4.6 2.2 3.6M13.5 3.7l2.2 3.6" />
      </Svg>
    ),
  },
  {
    name: "Popcorn",
    tilt: 9,
    art: (
      <Svg>
        <path d="M6 10h12l-1.6 10.1a1 1 0 0 1-1 .9H8.6a1 1 0 0 1-1-.9L6 10Z" />
        <path d="M10 10l.5 11M14 10l-.5 11" />
        <path d="M6.5 10a2.5 2.5 0 0 1 .9-4.4 2.8 2.8 0 0 1 4.6-1.7 2.8 2.8 0 0 1 4.6 1.7 2.5 2.5 0 0 1 .9 4.4" />
      </Svg>
    ),
  },
  {
    name: "Books",
    tilt: -6,
    art: (
      <Svg>
        <path d="M12 6.5C10.4 5.2 8.2 4.5 5 4.5H3.5v13H5c3.2 0 5.4.7 7 2 1.6-1.3 3.8-2 7-2h1.5v-13H19c-3.2 0-5.4.7-7 2Z" />
        <path d="M12 6.5v13" />
      </Svg>
    ),
  },
  {
    name: "Anime",
    tilt: 14,
    art: (
      // torii gate
      <Svg>
        <path d="M3 5.5c3 .9 6 1.3 9 1.3s6-.4 9-1.3" />
        <path d="M5 9.5h14M7 7v13M17 7v13M12 9.5v-2.7" />
      </Svg>
    ),
  },
  {
    name: "Music",
    tilt: -16,
    art: (
      <Svg>
        <path d="M9 18V5.5l11-2V16" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="17.5" cy="16" r="2.5" />
      </Svg>
    ),
  },
  {
    name: "Headphones",
    tilt: 7,
    art: (
      <Svg>
        <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
        <rect x="3" y="14" width="4.5" height="6.5" rx="1.5" />
        <rect x="16.5" y="14" width="4.5" height="6.5" rx="1.5" />
      </Svg>
    ),
  },
];

/**
 * Interest icons, each at its own angle. They pop in one by one when scrolled
 * into view, then keep a slow wiggle and a soft green glow (see `.interest` in
 * globals.css). Like the hero headline, they ignore "reduce motion" on purpose.
 */
export function Interests() {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-5 py-2" aria-label="Movies, books, anime and music">
      {icons.map(({ name, tilt, art }, i) => (
        <motion.li
          key={name}
          title={name}
          initial={{ opacity: 0, scale: 0.4, rotate: tilt * 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: tilt }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: i * 0.09 }}
          className={i % 2 ? "translate-y-2" : "-translate-y-1"}
        >
          <span
            className="interest flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-accent ring-1 ring-border-strong"
            style={{ "--wiggle-delay": `${i * -0.7}s`, "--wiggle-speed": `${3.2 + (i % 3) * 0.6}s` } as CSSProperties}
          >
            {art}
          </span>
          <span className="sr-only">{name}</span>
        </motion.li>
      ))}
    </ul>
  );
}
