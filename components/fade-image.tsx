"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * next/image that fades in once loaded, over the `bg-subtle` skeleton of its
 * container, instead of popping in. Lazy-loaded by default (next/image's default).
 *
 * Use it for below-the-fold images only. For above-the-fold images (hero photo,
 * featured cover) use plain next/image with `preload`, so they paint
 * immediately and are not held back by a fade (that would delay LCP).
 */
export function FadeImage({ className = "", onLoad, alt, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      alt={alt}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      className={`fade-img ${className} ${loaded ? "opacity-100" : "opacity-0"}`}
    />
  );
}
