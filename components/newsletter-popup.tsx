"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { NewsletterForm } from "./forms";
import { CloseIcon } from "./icons";

const DELAY_MS = 6000;
const KEY = "newsletter-popup-seen";

/** Asks once per visit, a few seconds in. Closes on X, Escape, or a click outside. */
export function NewsletterPopup() {
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    pathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Only remember "already seen" on the live site, so it always shows while developing.
      try {
        if (process.env.NODE_ENV === "production" && sessionStorage.getItem(KEY)) return;
      } catch {}
      // No need to ask on the newsletter page itself.
      if (pathRef.current.startsWith("/writings/newsletter")) return;
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="newsletter-popup-title"
        >
          <div className="absolute inset-0 bg-overlay backdrop-blur-sm" onClick={close} />
          <motion.div
            className="relative w-full max-w-md rounded-2xl bg-surface p-8 shadow-2xl ring-1 ring-border-strong"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted transition-all duration-300 hover:rotate-90 hover:bg-subtle hover:text-fg"
            >
              <CloseIcon />
            </button>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Newsletter</p>
            <h2 id="newsletter-popup-title" className="mt-3 text-2xl font-semibold tracking-tight">
              Get one short email, every two weeks.
            </h2>
            <p className="mt-2 text-sm text-muted">A short letter on what I&apos;m building and learning, plus one thing worth your time.</p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
