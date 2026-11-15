"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { stats } from "@/lib/site";
import { Container } from "./ui";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);

  // Counts up from 0 once the number scrolls into view.
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export function Stats() {
  return (
    <Container className="py-8">
      <dl className="grid divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col px-2 py-8 sm:px-8 sm:first:pl-0">
            <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
            <dd className="order-1 text-5xl font-semibold tracking-tight md:text-6xl">
              <Counter to={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
