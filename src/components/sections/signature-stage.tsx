"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CHAPTERS } from "@/data/home";
import { imageProps } from "@/data/images";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from "@/lib/easing";

const MotionImage = motion.create(Image);

const numeralClassName =
  "font-display text-[clamp(3rem,6vw,5.5rem)] leading-none";

/** Sticky desktop photograph that wipes between the five signature dishes. */
export function SignatureStage({ activeIndex }: { activeIndex: number }) {
  const reduced = usePrefersReducedMotion();
  const active = CHAPTERS[activeIndex];

  return (
    <div className="relative -mr-5 h-[78svh] max-h-[880px] w-[calc(100%+1.25rem)] sm:-mr-8 sm:w-[calc(100%+2rem)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-16 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,106,31,0.16), transparent 78%)",
        }}
      />
      <div className="blend-ink relative size-full overflow-hidden">
        {CHAPTERS.map((chapter, index) => {
          const isActive = index === activeIndex;
          return (
            <MotionImage
              key={chapter.id}
              src={imageProps(chapter.image).src}
              alt={chapter.title}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.08,
                clipPath: isActive
                  ? "inset(0% 0% 0% 0%)"
                  : "inset(0% 0% 100% 0%)",
              }}
              transition={{
                duration: reduced ? 0 : 1,
                ease: EASE_IN_OUT_QUART,
                opacity: { duration: reduced ? 0 : 0.5 },
              }}
              className="object-cover"
            />
          );
        })}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/25" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 100% at 60% 45%, transparent 40%, rgba(10,10,11,0.65) 100%)",
          }}
        />
      </div>

      {active && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
          <span className="relative block">
            <motion.span
              key={`numeral-${active.id}`}
              initial={{ opacity: 0, y: 22, letterSpacing: "0.3em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0em" }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              className={`${numeralClassName} block text-cream/90`}
            >
              {active.numeral}
            </motion.span>
            <motion.span
              key={`glow-${active.id}`}
              aria-hidden
              initial={{ opacity: 0.5, scale: 1 }}
              animate={{ opacity: 0, scale: 1.7 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className={`${numeralClassName} absolute inset-0 text-ember`}
            >
              {active.numeral}
            </motion.span>
          </span>
          <motion.span
            key={`price-${active.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="eyebrow rounded-full bg-red px-4 py-2 text-cream"
          >
            {active.price}
          </motion.span>
        </div>
      )}
    </div>
  );
}
