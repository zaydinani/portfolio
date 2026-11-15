import type { CSSProperties } from "react";
import { FadeImage } from "./fade-image";

export type StackPhoto = { src: string; alt: string; caption?: string };

/**
 * Prints dropped on a table: fixed positions and tilts (no randomness, so the
 * server and browser always render the same thing). Values are % of the stack's
 * width; supports up to 5 photos, extra ones reuse the pattern.
 */
const LAYOUT = [
  { left: 2, top: 8, rotate: -7 },
  { left: 30, top: 0, rotate: 4 },
  { left: 54, top: 12, rotate: -3 },
  { left: 12, top: 44, rotate: 6 },
  { left: 44, top: 50, rotate: -5 },
];

const SIZES = {
  sm: "max-w-[19rem]",
  md: "max-w-sm",
  lg: "max-w-md",
};

/** Width of one print, as % of the stack. Its photo is 4:5, plus a polaroid strip. */
const PRINT_W = 44;

export function PhotoStack({ photos, size = "md", label }: { photos: StackPhoto[]; size?: keyof typeof SIZES; label?: string }) {
  const items = photos.map((p, i) => ({ ...p, ...LAYOUT[i % LAYOUT.length] }));
  // Height of one print relative to the stack width: frame padding + 4:5 photo + caption strip.
  const printH = PRINT_W * (1.25 + 0.06) + 9;
  const height = Math.max(...items.map((p) => p.top)) + printH;

  return (
    <ul
      className={`photo-stack relative mx-auto w-full ${SIZES[size]}`}
      style={{ aspectRatio: `100 / ${height}` }}
      aria-label={label}
    >
      {items.map((p, i) => (
        <li
          key={p.src + i}
          className="absolute"
          style={{ left: `${p.left}%`, top: `${(p.top / height) * 100}%`, width: `${PRINT_W}%`, zIndex: i + 1 }}
        >
          <figure
            tabIndex={0}
            className="photo-print block rounded-[4px] bg-surface-hover p-[5%] pb-[2%] ring-1 ring-border-strong outline-none"
            style={{ "--tilt": `${p.rotate}deg` } as CSSProperties}
          >
            <span className="relative block aspect-[4/5] overflow-hidden rounded-[2px] bg-subtle">
              <FadeImage src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 200px, 40vw" className="object-cover" />
            </span>
            <figcaption className="truncate py-[6%] text-center font-mono text-[10px] text-muted sm:text-[11px]">
              {p.caption ?? " "}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
