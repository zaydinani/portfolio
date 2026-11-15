"use client";

import { useEffect, useState } from "react";

const LINE = 1.2; // line height in em; the window is exactly one line tall
const REST_MS = 3000; // how long each word stays put, perfectly sharp
const SLIDE_MS = 700; // how long the roll up takes
const BLUR_PX = 3; // motion blur, applied only while the word is moving

/** Words that roll upward one at a time and snap into place, like a picker wheel.
 *  This ignores the "reduce motion" setting on purpose: it is one small, slow,
 *  vertical movement and the hero depends on it. */
export function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [snap, setSnap] = useState(false); // true = jump back to the start with no animation
  const [moving, setMoving] = useState(false);

  // Rest, roll up, rest, roll up...
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let unblur: ReturnType<typeof setTimeout>;
    const step = () => {
      setI((n) => n + 1);
      setMoving(true);
      // Clear the blur just before the word lands, so it arrives sharp.
      unblur = setTimeout(() => setMoving(false), SLIDE_MS - 180);
      timer = setTimeout(step, REST_MS + SLIDE_MS);
    };
    timer = setTimeout(step, REST_MS);
    return () => {
      clearTimeout(timer);
      clearTimeout(unblur);
    };
  }, []);

  // The last slot is a copy of the first word. Once we have rolled onto it,
  // quietly jump back to the real first word so the loop never scrolls backwards.
  useEffect(() => {
    if (i !== words.length) return;
    const timer = setTimeout(() => {
      setSnap(true);
      setI(0);
    }, SLIDE_MS + 40);
    return () => clearTimeout(timer);
  }, [i, words.length]);

  useEffect(() => {
    if (!snap) return;
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setSnap(false)));
    return () => cancelAnimationFrame(raf);
  }, [snap]);

  const slots = [...words, words[0]];

  return (
    <span
      className="relative block overflow-hidden text-accent"
      style={{ height: `${LINE}em`, lineHeight: `${LINE}em` }}
    >
      <span className="sr-only">{words[0]}</span>
      <span
        aria-hidden
        className="block"
        style={{
          transform: `translateY(-${i * LINE}em)`,
          filter: moving ? `blur(${BLUR_PX}px)` : "blur(0px)",
          transition: snap
            ? "none"
            : `transform ${SLIDE_MS}ms cubic-bezier(0.5, 0, 0.2, 1.12), filter 220ms ease-out`,
        }}
      >
        {slots.map((w, n) => (
          <span key={n} className="block whitespace-nowrap" style={{ height: `${LINE}em` }}>
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
