import Link from "next/link";
import type { ReactNode } from "react";
import { FadeIn } from "./fade-in";
import { Circled } from "./scribble";
import { Button, Container, Label } from "./ui";

/* Small flat illustrations: soft fill, outline in the text color, green accents. */
const outline = "var(--fg)";
const fill = "var(--subtle)";
const green = "var(--accent)";

function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 72 72"
      width="72"
      height="72"
      fill="none"
      stroke={outline}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="art"
      aria-hidden
    >
      {children}
    </svg>
  );
}

export const WebsiteArt = () => (
  <Art>
    <rect x="6" y="12" width="52" height="40" rx="5" fill={fill} />
    <path d="M6 22h52" />
    <circle cx="12" cy="17" r="1.3" fill={outline} stroke="none" />
    <circle cx="17" cy="17" r="1.3" fill={outline} stroke="none" />
    <rect className="art-pop" x="12" y="28" width="20" height="16" rx="2" fill={green} />
    <path className="art-type" pathLength={1} d="M38 30h14" />
    <path className="art-type" pathLength={1} d="M38 36h14" />
    <path className="art-type" pathLength={1} d="M38 42h8" />
    <path className="art-cursor" d="M48 46l16 6-7 3-3 7-6-16Z" fill={outline} />
  </Art>
);

export const SeoArt = () => (
  <Art>
    <g className="art-scan">
      <circle cx="30" cy="30" r="20" fill={fill} />
      <path d="M45 45l17 17" strokeWidth="5" />
    </g>
    <path className="art-draw" pathLength={1} d="M19 38l8-8 6 5 9-11" stroke={green} strokeWidth="3.5" />
    <path className="art-arrow" d="M36 24h6v6" stroke={green} strokeWidth="3.5" />
  </Art>
);

export const DesignArt = () => (
  <Art>
    <g className="art-tilt">
      <path
        d="M36 8C19 8 7 20 7 36s12 28 28 28c5 0 7-3 5-7s-1-8 5-8h8c8 0 12-5 12-12C65 19 52 8 36 8Z"
        fill={fill}
      />
      <circle className="art-dot" cx="22" cy="30" r="4" fill={green} />
      <circle className="art-dot" cx="34" cy="21" r="4" fill={outline} />
      <circle className="art-dot" cx="47" cy="27" r="4" fill="var(--muted)" />
      <circle className="art-dot" cx="23" cy="44" r="4" fill={green} opacity=".55" />
    </g>
  </Art>
);

export const MobileArt = () => (
  <Art>
    <rect x="20" y="6" width="32" height="60" rx="6" fill={fill} />
    <path d="M32 11h8" />
    <clipPath id="mobile-screen">
      <rect x="23" y="15" width="26" height="44" rx="2" />
    </clipPath>
    <g clipPath="url(#mobile-screen)">
      <g className="art-scroll">
        <rect x="26" y="20" width="20" height="10" rx="2" fill={green} />
        <path d="M26 36h20M26 41h14M26 48h20M26 53h10M26 60h20M26 65h14" />
      </g>
    </g>
    <g className="art-notify">
      <rect x="27" y="14" width="34" height="10" rx="5" fill={outline} stroke="none" />
      <circle cx="33" cy="19" r="2.2" fill={green} stroke="none" />
      <path d="M38 19h17" stroke={fill} strokeWidth="2" />
    </g>
    <circle cx="36" cy="61" r="1.6" fill={outline} stroke="none" />
  </Art>
);

const MoreArt = () => (
  <Art>
    <circle cx="36" cy="36" r="26" fill={fill} />
    <path className="art-spin" d="M36 24v24M24 36h24" stroke={green} strokeWidth="4" />
  </Art>
);

export const SaasArt = () => (
  <svg viewBox="0 0 72 72" width="72" height="72" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="art" aria-hidden>
    <path className="art-lift" d="M36 10l26 12-26 12-26-12 26-12Z" fill={green} stroke={outline} />
    <path className="art-mid" d="M10 34l26 12 26-12" stroke="var(--band-fg)" />
    <path className="art-drop" d="M10 46l26 12 26-12" stroke="var(--band-fg)" />
  </svg>
);

const items = [
  {
    title: "Website development",
    text: "Business websites, online stores, personal sites, dashboards and web apps. Our clients get around 30% more customers once they're online with a site built to turn visitors into enquiries.",
    art: WebsiteArt,
    column: 0,
  },
  {
    title: "SEO",
    text: "Get found on Google without paying for every click. You get organic clients who are already searching for what you sell.",
    art: SeoArt,
    column: 1,
  },
  {
    title: "Design",
    text: "Clean, simple design that makes your brand feel trusted and easy to understand, on every screen.",
    art: DesignArt,
    column: 0,
  },
  {
    title: "Mobile apps",
    text: "Apps for iOS and Android: for your customers to book, order or collect rewards, or for running your business itself, like stock management, orders and staff schedules.",
    art: MobileArt,
    column: 1,
  },
  {
    title: "...and more",
    text: "Booking, ordering, automation. Tell me what slows your business down and we'll fix it.",
    art: MoreArt,
    column: 0,
  },
];

function HelpCard({ item, i }: { item: (typeof items)[number]; i: number }) {
  const Art = item.art;
  return (
    <FadeIn delay={i * 0.08}>
      <Link href="/contact" className="card group block bg-surface p-8 hover:bg-surface-hover">
        <Art />
        <h3 className="mt-7 text-xl font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
        <p className="mt-6 flex items-center gap-2 text-sm font-medium">
          <span className="link-slide">Get started</span>
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </p>
      </Link>
    </FadeIn>
  );
}

/** `footer` renders under the blocks (e.g. the "Work with Quasart" button on the home page). */
export function HelpSection({ footer }: { footer?: ReactNode } = {}) {
  return (
    <Container className="py-24">
      <FadeIn>
        <Label>How we help</Label>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
          How can we <Circled>help</Circled>
          <br />
          your business?
        </h2>
      </FadeIn>

      {/* Two staggered columns */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {[0, 1].map((col) => (
          <div key={col} className={`flex flex-col gap-6 ${col === 1 ? "md:mt-16" : ""}`}>
            {items.map((item, i) => item.column === col && <HelpCard key={item.title} item={item} i={i} />)}
          </div>
        ))}
      </div>

      {/* SaaS band */}
      <FadeIn className="mt-6">
        <div className="group flex flex-col gap-8 rounded-xl bg-band p-8 text-band-fg md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
            <div>
              <SaasArt />
            </div>
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">SaaS</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">Have an idea for software?</h3>
              <p className="mt-2 text-band-fg/65">
                We design, build, and launch SaaS products, from the first working version to your first paying users.
              </p>
            </div>
          </div>
          <Button href="/contact" variant="accent" className="shrink-0 self-start md:self-center">
            Talk about your idea
          </Button>
        </div>
      </FadeIn>

      {footer && <FadeIn className="mt-10">{footer}</FadeIn>}
    </Container>
  );
}
