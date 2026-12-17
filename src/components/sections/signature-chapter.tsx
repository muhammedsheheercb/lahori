"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Photo } from "@/components/ui/photo";
import type { Chapter } from "@/data/home";
import { EXCLUDED_ROUTES } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/** One dish; dims unless it is the chapter crossing the viewport centre. */
export function SignatureChapter({ chapter }: { chapter: Chapter }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.85, 1],
    [0.35, 1, 1, 0.35],
  );

  return (
    <motion.div
      ref={ref}
      key={reduced ? "static" : "animated"}
      style={reduced ? undefined : { opacity }}
      className="border-t border-cream/10 py-12 first:border-t-0 sm:py-14 lg:min-h-svh lg:py-24 lg:first:pt-[26vh]"
    >
      <div className="flex items-baseline gap-5">
        <span className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-none text-red/80">
          {chapter.numeral}
        </span>
        <span className="eyebrow text-saffron">{chapter.accent}</span>
      </div>
      <h3 className="font-display mt-5 text-[clamp(2.6rem,6.5vw,5rem)] leading-[0.88] text-cream">
        {chapter.title}
      </h3>
      <p className="font-script mt-3 text-[clamp(1.1rem,2.2vw,1.7rem)] text-bone/70">
        {chapter.subtitle}
      </p>
      <div
        className="relative mt-7 aspect-4/3 overflow-hidden rounded-sm lg:hidden"
        data-cursor={chapter.price}
      >
        <Photo
          name={chapter.image}
          alt={chapter.title}
          sizes="100vw"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        <span className="eyebrow absolute right-4 bottom-4 rounded-full bg-red px-3.5 py-1.5 text-cream">
          {chapter.price}
        </span>
      </div>
      <p className="mt-6 max-w-prose text-[0.95rem] leading-relaxed text-bone/80">
        {chapter.body}
      </p>
      <a
        href={EXCLUDED_ROUTES.menu}
        className="group eyebrow mt-6 inline-flex min-h-11 items-center gap-3 text-cream/70 transition-colors hover:text-red"
      >
        <span className="hidden lg:inline">{chapter.price}</span>
        <span className="hidden h-px w-8 bg-current transition-all duration-500 group-hover:w-14 lg:block" />
        Find it on the menu
      </a>
    </motion.div>
  );
}
