import type { ProductPlatform, ProductStatus } from "@/lib/products";

const base = "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider";

/** "Live" uses the accent; "Beta" and "Building" stay quiet. */
export function StatusTag({ status }: { status: ProductStatus }) {
  const live = status === "Live";
  return (
    <span className={`${base} ${live ? "bg-accent/15 text-accent-text ring-1 ring-accent/30" : "bg-subtle text-muted"}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${live ? "bg-accent" : "bg-muted/60"}`} />
      {status}
    </span>
  );
}

/** Neutral outlined chip with a tiny monitor (web) or phone (mobile) icon. */
export function PlatformTag({ platform }: { platform: ProductPlatform }) {
  return (
    <span className={`${base} text-fg/75 ring-1 ring-border-strong`}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {platform === "Mobile app" ? (
          <>
            <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
            <path d="M11 18h2" />
          </>
        ) : (
          <>
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M8 20h8M12 16v4" />
          </>
        )}
      </svg>
      {platform}
    </span>
  );
}

export function ProductTags({ status, platform }: { status: ProductStatus; platform: ProductPlatform }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <StatusTag status={status} />
      <PlatformTag platform={platform} />
    </div>
  );
}
