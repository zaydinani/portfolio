"use client";

import { useEffect, useRef } from "react";

// The lamp sits just outside the bottom-right corner (in % of the box).
const LAMP = { x: 0.9, y: 1.1 };

/**
 * A street-lamp glow: a soft green light fixed in the bottom-right corner, with a
 * blurred beam that slowly turns toward the mouse. The light itself never moves.
 * On touch screens the beam rests and the whole glow just breathes (.mouse-glow CSS).
 * The parent must be position: relative and overflow: hidden.
 */
export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;

    // Angle (degrees) from the lamp to a point in the box.
    const angleTo = (px: number, py: number) => {
      const r = host.getBoundingClientRect();
      return (Math.atan2(py - LAMP.y * r.height, px - LAMP.x * r.width) * 180) / Math.PI;
    };
    const restAngle = () => {
      const r = host.getBoundingClientRect();
      return angleTo(r.width * 0.45, r.height * 0.35); // pointing up-left into the box
    };

    let target = restAngle();
    let angle = target;
    let targetStrength = 0.55;
    let strength = targetStrength;
    let raf = 0;

    const paint = () => {
      el.style.setProperty("--beam-angle", `${angle}deg`);
      el.style.setProperty("--beam-strength", `${strength}`);
    };
    paint();

    // Ease toward the target so the beam swings slowly, like a lamp turning.
    const step = () => {
      angle += (target - angle) * 0.06;
      strength += (targetStrength - strength) * 0.06;
      paint();
      raf = Math.abs(target - angle) > 0.05 || Math.abs(targetStrength - strength) > 0.005 ? requestAnimationFrame(step) : 0;
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      target = angleTo(e.clientX - r.left, e.clientY - r.top);
      targetStrength = 1;
      start();
    };
    const onLeave = () => {
      target = restAngle();
      targetStrength = 0.55;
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

  return (
    <div ref={ref} aria-hidden className="mouse-glow pointer-events-none absolute inset-0">
      <div className="glow-beam" />
    </div>
  );
}
