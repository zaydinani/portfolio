"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * After moving to another page, glide all the way to the top. Next.js on its own
 * stops at the top of the page content, just under the sticky nav, which left a
 * small gap. Back/forward navigation keeps the browser's remembered position,
 * and links to a #section are left alone.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const first = useRef(true);
  const fromHistory = useRef(false);

  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}
