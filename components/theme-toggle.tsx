"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore, type MouseEvent } from "react";

// true on the client after hydration, false on the server (avoids a mismatch,
// since the server can't know the visitor's theme)
const noop = () => () => {};
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

/** Light/dark switch: a sliding thumb with a sun that turns into a moon, and the
 *  new theme spreading out from the switch like a bubble.
 *  Position and icon are driven by the `.dark` class in CSS (see globals.css),
 *  so it is already correct on first paint. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    const root = document.documentElement;
    const button = e.currentTarget;

    // Small springy bump on the switch itself.
    button.classList.remove("toggle-bump");
    void button.offsetWidth; // restart the animation
    button.classList.add("toggle-bump");

    const apply = () => {
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      setTheme(next);
    };

    // Browsers without the View Transitions API: a gentle color fade instead.
    if (!document.startViewTransition) {
      root.classList.add("theme-transition");
      apply();
      window.setTimeout(() => root.classList.remove("theme-transition"), 400);
      return;
    }

    // The new theme grows out of the switch as a circle until it covers the page.
    const r = button.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className="relative inline-flex h-7 w-12 shrink-0 items-center rounded-full bg-subtle ring-1 ring-border-strong transition-colors hover:ring-fg/30"
    >
      <span className="theme-thumb absolute left-1 flex h-5 w-5 items-center justify-center rounded-full bg-surface text-fg shadow-sm">
        {/* Sun */}
        <svg className="theme-sun absolute" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2v2.2M12 19.8V22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2 12h2.2M19.8 12H22M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
        </svg>
        {/* Moon */}
        <svg className="theme-moon absolute text-accent" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
        </svg>
      </span>
    </button>
  );
}
