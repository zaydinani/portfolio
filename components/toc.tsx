"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/content";

const NAV_OFFSET = 96;

/** Eased scroll, slower and softer than the browser default. Always animates,
 *  even with "reduce motion" on, because jumping straight there is what you asked to avoid. */
function scrollToY(target: number, duration = 1000) {
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const start = window.scrollY;
  const distance = Math.min(target, maxY) - start;
  const t0 = performance.now();
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration);
    window.scrollTo({ top: start + distance * ease(p), behavior: "instant" });
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Table of contents built from the article's h2/h3 headings: highlights the
 *  current section, and glides to a heading with a brief, gentle grow when clicked. */
export function Toc({ headings }: { headings: Heading[] }) {
  const [current, setCurrent] = useState(headings[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    scrollToY(el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET);
    history.replaceState(null, "", `#${id}`);
    setCurrent(id);
    el.classList.remove("heading-pulse");
    void el.offsetWidth; // restart the animation
    setTimeout(() => el.classList.add("heading-pulse"), 450);
  };

  return (
    <ul className="mt-4 space-y-2.5 border-l border-border text-sm">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            onClick={(e) => go(e, h.id)}
            className={`-ml-px block cursor-pointer border-l transition-all duration-300 hover:border-accent hover:text-fg ${
              h.depth === 3 ? "pl-7 text-[13px]" : "pl-4"
            } ${current === h.id ? "border-accent text-fg" : "border-transparent text-muted"}`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  );
}
