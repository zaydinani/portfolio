import Image from "next/image";
import { heroPhoto, site } from "@/lib/site";

/** Blob outlines with identical structure, so the browser can morph between them. */
const BLOB_SHAPES = [
  "M354.5 115.6C375.2 154 354.5 235.7 328.1 278C301.7 320.4 240.4 370.3 196 370C151.5 369.6 86.3 319.7 61.3 275.7C36.4 231.8 22.6 144.3 46.3 106.3C70 68.4 152.2 46.5 203.6 48C254.9 49.6 333.7 77.3 354.5 115.6Z",
  "M348.4 145.8C366.2 193.1 365.5 280.6 336.5 314.3C307.4 347.9 224.4 356.7 174.1 347.7C123.8 338.8 50 301.5 34.7 260.4C19.3 219.2 49.4 139.4 81.9 101.1C114.4 62.8 185.3 23.1 229.7 30.6C274.1 38 330.6 98.5 348.4 145.8Z",
  "M350.2 97.2C375.9 137.7 363.5 221.1 340.7 267.5C317.9 313.8 257 373 213.4 375.5C169.9 378 107 323.8 79.5 282.4C52 241.1 30.7 170.3 48.5 127.4C66.4 84.4 136.3 29.5 186.6 24.5C236.8 19.5 324.5 56.7 350.2 97.2Z",
  "M345.9 129.5C367.3 173.1 367.1 253.3 340.6 295.6C314 337.9 232.7 388.4 186.5 383.5C140.2 378.6 82.9 311.7 63.1 266.1C43.3 220.5 42.8 148.6 67.7 110C92.5 71.4 165.8 31.2 212.2 34.4C258.6 37.7 324.5 86 345.9 129.5Z"
];

/** Photo on the right of the hero, sitting in front of a soft green blob. */
export function HeroPhoto() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[462px] md:ml-auto md:mr-0 md:max-w-[484px]">
      {/* Green blob */}
      <svg
        viewBox="0 0 400 400"
        className="blob absolute left-[4%] top-[6%] h-[92%] w-[92%] text-accent"
        aria-hidden
      >
        {/* Morphs between a few blob outlines; the CSS .blob class adds a slow drift and turn */}
        <path fill="currentColor" d={BLOB_SHAPES[0]}>
          <animate
            attributeName="d"
            dur="14s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.25;0.5;0.75;1"
            keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
            values={[...BLOB_SHAPES, BLOB_SHAPES[0]].join(";")}
          />
        </path>
      </svg>

      {/* Photo (or placeholder until one is added) */}
      <div className="absolute inset-x-[8%] bottom-0 top-[6%]">
        {heroPhoto ? (
          <Image
            src={heroPhoto}
            alt={site.name}
            fill
            preload
            fetchPriority="high"
            className="object-contain object-bottom"
            sizes="(min-width: 768px) 40vw, 90vw"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-end">
            <svg viewBox="0 0 200 240" className="h-[78%] text-fg/15" aria-hidden>
              <circle cx="100" cy="82" r="48" fill="currentColor" />
              <path d="M10 240c0-52 40-86 90-86s90 34 90 86Z" fill="currentColor" />
            </svg>
            <span className="mt-3 font-mono text-[11px] uppercase tracking-wider text-fg/60">
              Photo goes here
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
