"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import data from "@/data/how-i-work.json";
import type { ToolIcons } from "@/lib/tool-icons";
import { DesignArt, MobileArt, SeoArt, WebsiteArt } from "./help-section";

// Content: data/how-i-work.json. Page: app/how-i-work/page.tsx.
// Tool logos are resolved on the server (lib/tool-icons.ts) and passed in as `icons`.

type Step = (typeof data.process)[number];
type Service = (typeof data.services)[number];
type Tool = { name: string; icon?: string; main?: boolean; category: string; services: string[]; use: string };
const tools = data.tools as Tool[];

const ease = [0.22, 1, 0.36, 1] as const;
const ART: Record<string, () => ReactNode> = { website: WebsiteArt, seo: SeoArt, design: DesignArt, mobile: MobileArt };

/* ------------------------------------------------------------------ */
/* 1. Process: a line fills in as you scroll, lighting up each step.   */
/* ------------------------------------------------------------------ */

export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const steps = data.process;
  const [active, setActive] = useState(-1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(p <= 0 ? -1 : Math.min(steps.length - 1, Math.floor(p * steps.length)));
  });

  return (
    <ol ref={ref} className="relative">
      {/* track + scroll-linked fill */}
      <span aria-hidden className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />
      <motion.span
        aria-hidden
        style={{ scaleY: fill }}
        className="absolute left-[18px] top-2 bottom-2 w-[3px] origin-top rounded-full bg-accent"
      />
      {steps.map((s, i) => (
        <StepItem key={s.title} step={s} index={i} on={i <= active} current={i === active} />
      ))}
    </ol>
  );
}

function StepItem({ step, index, on, current }: { step: Step; index: number; on: boolean; current: boolean }) {
  return (
    <motion.li
      className="relative grid grid-cols-[40px_1fr] gap-6 pb-14 last:pb-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease }}
    >
      <span
        className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs ring-4 ring-bg transition-all duration-500 ${
          on ? "bg-accent text-on-accent" : "bg-surface text-muted shadow-[inset_0_0_0_1px_var(--border-strong)]"
        } ${current ? "scale-110" : ""}`}
      >
        {String(index + 1).padStart(2, "0")}
        {current && <span aria-hidden className="step-ping absolute inset-0 rounded-full bg-accent" />}
      </span>
      <div className={`pt-1.5 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-60"}`}>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{step.time}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">{step.title}</h3>
        <p className="mt-3 max-w-xl leading-relaxed text-fg/80">{step.text}</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-subtle px-3 py-1.5 text-sm">
          <span aria-hidden className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${on ? "bg-accent" : "bg-fg/30"}`} />
          <span className="text-muted">You get:</span> {step.deliverable}
        </p>
      </div>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ */
/* 2. What you can expect: small icons that animate on card hover.     */
/* ------------------------------------------------------------------ */

const ICONS: Record<string, ReactNode> = {
  chat: (
    <>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4h0.5A2.5 2.5 0 0 1 4 13.5Z" />
      <path className="exp-dots" d="M9 10h.01M12 10h.01M15 10h.01" strokeWidth="2.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2.5" />
      <path d="M4 10h16M9 3v4M15 3v4" />
      <path className="exp-check" pathLength={1} d="m9 15 2 2 4-4" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle className="exp-pupil" cx="12" cy="12" r="2.8" />
    </>
  ),
  price: (
    <>
      <path d="M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2a1.5 1.5 0 0 1 1 .44l7.4 7.4a1.5 1.5 0 0 1 0 2.12l-7.2 7.2a1.5 1.5 0 0 1-2.12 0l-7.4-7.4a1.5 1.5 0 0 1-.38-1.06Z" className="exp-swing" />
      <circle cx="8.5" cy="8.5" r="1.4" />
    </>
  ),
  key: (
    <g className="exp-turn">
      <circle cx="8" cy="15.5" r="4" />
      <path d="m11 12.5 8.5-8.5M16 7l2.5 2.5M14 9l1.8 1.8" />
    </g>
  ),
  bolt: <path className="exp-zap" d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12Z" />,
};

export function ExpectationCard({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="card group h-full bg-surface p-7 hover:bg-surface-hover">
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-subtle text-fg transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="overflow-visible">
          {ICONS[icon]}
        </svg>
      </span>
      <h3 className="mt-6 text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared pill with a sliding highlight (layoutId per group).          */
/* ------------------------------------------------------------------ */

function SlidingPill({
  group,
  active,
  onClick,
  children,
}: {
  group: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-2 font-mono sm:px-4 text-xs uppercase tracking-wider transition-colors duration-300 ${
        active ? "text-bg" : "text-fg/70 hover:text-fg"
      }`}
    >
      {active && (
        <motion.span
          layoutId={`pill-${group}`}
          aria-hidden
          className="absolute inset-0 rounded-full bg-fg"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative">{children}</span>
    </button>
  );
}


/* ------------------------------------------------------------------ */
/* Tool logo: a Simple Icons path, your own SVG file, or letters.      */
/* ------------------------------------------------------------------ */

function ToolBadge({ tool, icons, size = "md" }: { tool: Tool; icons: ToolIcons; size?: "md" | "lg" | "xl" }) {
  const icon = tool.icon ? icons[tool.icon] : undefined;
  const box = { md: "h-10 w-10 text-xs", lg: "h-12 w-12 text-sm", xl: "h-14 w-14 text-base" }[size];
  const glyph = { md: 18, lg: 22, xl: 26 }[size];
  const letters = tool.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-lg bg-subtle font-mono font-medium text-fg/80 transition-all duration-300 group-hover/row:bg-accent group-hover/row:text-on-accent group-hover/tile:-rotate-6 group-hover/tile:bg-accent group-hover/tile:text-on-accent ${box}`}
    >
      {icon?.kind === "path" ? (
        <svg viewBox="0 0 24 24" width={glyph} height={glyph} fill="currentColor">
          <path d={icon.d} />
        </svg>
      ) : icon?.kind === "file" ? (
        // eslint-disable-next-line @next/next/no-img-element -- tiny local SVG logo
        <img src={icon.src} alt="" width={glyph} height={glyph} />
      ) : (
        letters
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Main stack: the handful of tools behind most projects.           */
/* ------------------------------------------------------------------ */

export function MainStack({ icons }: { icons: ToolIcons }) {
  const main = tools.filter((t) => t.main);
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {main.map((t, i) => (
        <motion.li
          key={t.name}
          className={i === main.length - 1 && main.length % 2 === 1 ? "col-span-2 sm:col-span-1" : undefined}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease, delay: i * 0.08 }}
        >
          <div className="card group/tile flex h-full flex-col bg-surface p-6 hover:bg-surface-hover">
            <ToolBadge tool={t} icons={icons} size="xl" />
            <p className="mt-6 text-lg font-semibold tracking-tight">{t.name}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{t.category}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t.use}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Tools for each service: tabs, the panel swaps with a stagger.    */
/* ------------------------------------------------------------------ */

export function ServiceTools({ icons }: { icons: ToolIcons }) {
  const [id, setId] = useState(data.services[0].id);
  const service = data.services.find((s) => s.id === id) as Service;
  // main-stack tools first, then the rest in their usual order
  const list = tools.filter((t) => t.services.includes(id)).sort((a, b) => Number(!!b.main) - Number(!!a.main));
  const Art = ART[service.art];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex w-full gap-1 overflow-x-auto rounded-full bg-subtle p-1 ring-1 ring-border [scrollbar-width:none] sm:inline-flex sm:w-auto" role="group" aria-label="Choose a service">
        {data.services.map((s) => (
          <SlidingPill key={s.id} group="service" active={s.id === id} onClick={() => setId(s.id)}>
            {s.label}
          </SlidingPill>
        ))}
      </div>

      <div className="card group mt-8 overflow-hidden bg-surface">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={id}
            className="p-7 md:p-10"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-center">
              <div className="shrink-0">
                <Art />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold tracking-tight">{service.label}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted">{service.summary}</p>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">{list.length} tools</p>
            </div>
            <ul className="mt-2 grid gap-x-10 md:grid-cols-2">
              {list.map((t, i) => (
                <motion.li
                  key={t.name}
                  className="group/row flex gap-4 border-b border-border py-5 last:border-0 md:[&:nth-last-child(2):nth-child(odd)]:border-0"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.08 + Math.min(i, 12) * 0.04 }}
                >
                  <ToolBadge tool={t} icons={icons} />
                  <div>
                    <p className="flex flex-wrap items-baseline gap-x-2 font-medium">
                      {t.name}
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.category}</span>
                      {t.main && <MainMark />}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{t.use}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

function MainMark() {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent-text">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" /> Main stack
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Full toolkit: filter by service; tiles reflow smoothly.          */
/* ------------------------------------------------------------------ */

export function Toolkit({ icons }: { icons: ToolIcons }) {
  const [filter, setFilter] = useState<string>("all");
  const list = tools.filter((t) => filter === "all" || t.services.includes(filter));
  const options = [{ id: "all", label: "All" }, ...data.services];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-wrap gap-1" role="group" aria-label="Filter tools by service">
        {options.map((o) => {
          const count = o.id === "all" ? tools.length : tools.filter((t) => t.services.includes(o.id)).length;
          return (
            <SlidingPill key={o.id} group="toolkit" active={filter === o.id} onClick={() => setFilter(o.id)}>
              {o.label} <span className="opacity-50">{count}</span>
            </SlidingPill>
          );
        })}
      </div>

      <motion.ul layout className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((t) => (
            <motion.li
              key={t.name}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease }}
            >
              <div
                title={t.use}
                className="card group/tile flex h-full flex-col items-center gap-3 bg-surface px-3 py-5 text-center hover:bg-surface-hover"
              >
                <ToolBadge tool={t} icons={icons} size="lg" />
                <div>
                  <p className="text-sm font-medium leading-snug">{t.name}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">{t.category}</p>
                </div>
                {t.main && <MainMark />}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </MotionConfig>
  );
}
