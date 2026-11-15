import Link from "next/link";
import Image from "next/image";
import { FadeImage } from "./fade-image";
import type { ComponentProps, ReactNode } from "react";
import { FadeIn } from "./fade-in";

export function Container({
  className = "",
  narrow = false,
  children,
}: {
  className?: string;
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full px-6 ${narrow ? "max-w-4xl" : "max-w-[1160px]"} ${className}`}
    >
      {children}
    </div>
  );
}

const buttonStyles = {
  primary: "bg-fg text-bg hover:bg-fg/85",
  accent: "bg-accent text-on-accent hover:bg-accent/85",
  ghost: "text-fg ring-1 ring-border-strong hover:ring-fg/30",
};

export type ButtonVariant = keyof typeof buttonStyles;

/** Button look, for links that can't use <Button> (e.g. external links). */
export function buttonClass(variant: ButtonVariant = "primary", className = "") {
  return `inline-flex items-center gap-2 rounded-btn px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${buttonStyles[variant]} ${className}`;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles }) {
  return (
    <Link
      className={buttonClass(variant, className)}
      {...props}
    />
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-xs uppercase tracking-[0.14em] text-muted ${className}`}>
      {children}
    </p>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-subtle px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-fg/70">
      {children}
    </span>
  );
}

/** Cover image, or a calm placeholder block until real imagery exists.
 *  `badge` sits in the bottom-left corner on a frosted, see-through background. */
export function Cover({
  src,
  alt,
  aspect = "aspect-[16/10]",
  badge,
  showLabel = true,
  bare = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  preload = false,
  top = false,
  ratio,
}: {
  src?: string;
  alt: string;
  aspect?: string;
  badge?: ReactNode;
  showLabel?: boolean;
  /** No border of its own, for use inside a bordered card. */
  bare?: boolean;
  /** How wide the image is on screen, so the browser downloads the right size. */
  sizes?: string;
  /** Only for images visible without scrolling (e.g. the featured post). */
  preload?: boolean;
  /** Crop from the top instead of the centre (good for website screenshots). */
  top?: boolean;
  /** Exact width/height ratio for the frame; overrides `aspect`. */
  ratio?: number;
}) {
  const fit = top ? "object-cover object-top" : "object-cover";
  return (
    <div
      className={`${bare ? "rounded-lg" : "card"} relative ${ratio ? "" : aspect} w-full overflow-hidden bg-subtle`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {src ? (
        preload ? (
          <Image
            src={src}
            alt={alt}
            fill
            preload
            className={`fade-img ${fit} group-hover:scale-[1.03]`}
            sizes={sizes}
          />
        ) : (
          <FadeImage src={src} alt={alt} fill className={`${fit} group-hover:scale-[1.03]`} sizes={sizes} />
        )
      ) : (
        showLabel && (
          <div className="flex h-full items-start p-5">
            <span className="font-mono text-xs uppercase tracking-wider text-muted">{alt}</span>
          </div>
        )
      )}
      {badge && (
        <span className="absolute bottom-3 left-3 rounded-full bg-bg/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-fg backdrop-blur-md">
          {badge}
        </span>
      )}
    </div>
  );
}

export function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <Container className="pt-12 pb-12 md:pt-16">
      <FadeIn>
        <Label>{label}</Label>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        {children && <p className="mt-5 max-w-xl text-lg text-muted">{children}</p>}
      </FadeIn>
    </Container>
  );
}

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-sm tracking-widest" aria-label={`${rating} out of 5 stars`}>
      <span className="text-accent">{"★".repeat(rating)}</span>
      <span className="text-fg/15">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
      <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
      <span className="link-slide">{children}</span>
    </Link>
  );
}
