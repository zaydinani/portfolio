"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { Shot } from "@/lib/projects";
import { FadeImage } from "./fade-image";
import { CloseIcon, ExpandIcon } from "./icons";

/**
 * A few screenshot thumbnails; click one to enlarge. The enlarged view steps
 * through every screenshot (arrows, keys), and long full-page captures scroll
 * inside it. Esc or a click outside closes it.
 */
export function Gallery({
  shots,
  label,
  kind = "desktop",
  visible = 3,
}: {
  shots: Shot[];
  /** e.g. "Dirar Travel desktop", used for alt text */
  label: string;
  kind?: "desktop" | "phone";
  /** How many thumbnails to show; the rest are reachable in the enlarged view */
  visible?: number;
}) {
  const [active, setActive] = useState<number | null>(null);
  const phone = kind === "phone";
  const thumbs = shots.slice(0, visible);
  const hidden = shots.length - thumbs.length;
  // Frames take the shape of the widest screenshot, so no thumbnail is cut off at
  // the sides. Taller captures fill the width and are trimmed at the bottom only.
  const widest = Math.max(...thumbs.map((s) => s.width / s.height));
  const ratio = phone ? Math.min(Math.max(widest, 0.4), 0.8) : Math.min(Math.max(widest, 1.2), 2.2);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i === null ? i : (i + 1) % shots.length));
      if (e.key === "ArrowLeft") setActive((i) => (i === null ? i : (i - 1 + shots.length) % shots.length));
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [active, shots.length]);

  if (!shots.length) return null;
  const step = (d: number) => setActive((i) => (i === null ? i : (i + d + shots.length) % shots.length));

  return (
    <MotionConfig reducedMotion="user">
      <div className={`grid gap-4 ${phone ? "grid-cols-3 sm:max-w-xl" : "sm:grid-cols-3"}`}>
        {thumbs.map((shot, i) => {
          const more = i === thumbs.length - 1 && hidden > 0;
          return (
            <motion.div key={shot.src} layoutId={`${kind}-${i}`}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={more ? `Open gallery (${shots.length} screenshots)` : `Enlarge ${label} screenshot ${i + 1}`}
                className="card group relative block w-full cursor-pointer overflow-hidden bg-subtle text-left"
                style={{ aspectRatio: ratio }}
              >
                <FadeImage
                  src={shot.src}
                  alt={`${label} screenshot ${i + 1}`}
                  fill
                  className="object-cover object-top group-hover:scale-[1.03]"
                  sizes={phone ? "(min-width: 640px) 180px, 30vw" : "(min-width: 640px) 280px, 100vw"}
                />
                {more ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-overlay font-mono text-sm text-band-fg backdrop-blur-[2px]">
                    +{hidden} more
                  </span>
                ) : (
                  <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-bg/70 text-fg opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <ExpandIcon />
                  </span>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${label} screenshot ${active + 1} of ${shots.length}`}
          >
            <div className="absolute inset-0 cursor-pointer bg-overlay backdrop-blur-sm" onClick={() => setActive(null)} />
            <motion.div
              layoutId={active < thumbs.length ? `${kind}-${active}` : undefined}
              className={`relative w-full ${phone ? "max-w-sm" : "max-w-5xl"}`}
            >
              {/* Long full-page screenshots scroll inside this box */}
              <div className="max-h-[82vh] overflow-y-auto overscroll-contain rounded-xl bg-subtle shadow-2xl ring-1 ring-border-strong">
                <Image
                  key={shots[active].src}
                  src={shots[active].src}
                  alt={`${label} screenshot ${active + 1}`}
                  width={shots[active].width}
                  height={shots[active].height}
                  sizes={phone ? "384px" : "(min-width: 1024px) 1024px, 100vw"}
                  className="h-auto w-full"
                />
              </div>

              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute -top-3 -right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface text-fg shadow-md transition-transform duration-300 hover:scale-110"
              >
                <CloseIcon />
              </button>

              {shots.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-4 text-band-fg">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-fg shadow-md transition-transform hover:-translate-x-0.5">
                    ←
                  </button>
                  <span className="min-w-14 text-center font-mono text-sm">
                    {active + 1} / {shots.length}
                  </span>
                  <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-fg shadow-md transition-transform hover:translate-x-0.5">
                    →
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
