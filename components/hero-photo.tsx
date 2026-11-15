import Image from "next/image";
import { heroPhoto, site } from "@/lib/site";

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
        <path
          fill="currentColor"
          d="M318 70c47 38 71 98 57 156-14 58-67 104-126 126-59 22-125 20-164-17S26 238 40 180 106 63 163 38c57-25 108-6 155 32Z"
        />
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
