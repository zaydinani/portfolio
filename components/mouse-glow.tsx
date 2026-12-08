"use client";

import { useEffect, useRef } from "react";

const REST = { x: 90, y: 110 }; // resting spot: bottom-right corner (in % of the box)

/**
 * A soft green glow that follows the mouse inside its parent box and glides back
 * to the corner when the mouse leaves. On touch screens it just breathes slowly
 * (the breathing comes from the .mouse-glow CSS). The parent must be position: relative.
 */
export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    let target = { ...REST };
    const pos = { ...REST };
    let raf = 0;

    // Ease toward the target each frame so the glow trails the cursor smoothly.
    const step = () => {
      pos.x += (target.x - pos.x) * 0.08;
      pos.y += (target.y - pos.y) * 0.08;
      el.style.setProperty("--gx", `${pos.x}%`);
      el.style.setProperty("--gy", `${pos.y}%`);
      raf = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.1 ? requestAnimationFrame(step) : 0;
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      target = { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
      start();
    };
    const onLeave = () => {
      target = { ...REST };
      start();
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} aria-hidden className="mouse-glow pointer-events-none absolute inset-0" />;
}
