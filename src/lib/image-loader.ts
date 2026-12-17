import type { ImageLoaderProps } from "next/image";

/** Largest pre-encoded variant; anything wider uses the full-size original. */
const LARGEST_VARIANT = 1000;

export default function imageLoader({ src, width }: ImageLoaderProps) {
  const isPortraitPoster = src.includes("hero-film-portrait");
  const largest = isPortraitPoster ? 640 : LARGEST_VARIANT;
  if (!src.startsWith("/img/") || width > largest) return src;
  return src.replace(/\.webp$/, `-${width}.webp`);
}
