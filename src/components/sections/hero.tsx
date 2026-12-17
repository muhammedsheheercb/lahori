"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { MaskLines } from "@/components/motion/mask-lines";
import { HalalMark } from "@/components/ui/brand";
import { Button } from "@/components/ui/button";
import { RESTAURANT } from "@/data/restaurant";
import { EXCLUDED_ROUTES } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { BackgroundFilm } from "./background-film";
import { HeroEmbers } from "./hero-embers";

const FACTS = [
  { label: "Since", value: "Lahore" },
  { label: "Open", value: "7 days · hours vary" },
  { label: "Karahi", value: "By the kilo" },
  { label: "Kitchen", value: "Chefs from Lahore" },
];

const HEADLINE = [
  { id: "lahore", content: "Lahore" },
  {
    id: "taste",
    content: <span className="text-red">is a taste</span>,
  },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const filmY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const filmScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.24]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  // Remount without motion values when the preference resolves after hydration.
  const motionKey = reduced ? "static" : "animated";

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex h-[100svh] min-h-[640px] flex-col justify-between overflow-hidden"
    >
      <motion.div
        key={`film-${motionKey}`}
        className="absolute inset-0 z-0"
        style={reduced ? undefined : { y: filmY, scale: filmScale }}
      >
        <BackgroundFilm
          src="/video/hero-v2.mp4"
          srcPortrait="/video/hero-v2-portrait.mp4"
          poster="hero-film"
          posterPortrait="hero-film-portrait"
          alt="Families arriving at Lahori Karahi on a wet evening, the sign lit above the door"
          eager
        />
        <HeroEmbers />
        <HeroGrading />
      </motion.div>

      <motion.div
        key={`copy-${motionKey}`}
        className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col items-center justify-end px-5 pt-20 pb-4 text-center [text-shadow:0_2px_40px_rgba(10,10,11,0.75),0_1px_6px_rgba(10,10,11,0.5)] sm:items-start sm:px-8 sm:pb-10 sm:text-left"
        style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.15, duration: 0.9 }}
          className="font-script text-[clamp(1.35rem,2.2vw,2rem)] leading-[1.5] text-red"
        >
          {RESTAURANT.tagline}
        </motion.p>
        <MaskLines
          className="mt-1"
          delay={2.25}
          lineClassName="font-display text-[clamp(2.9rem,12.5vw,3.3rem)] text-cream sm:text-[clamp(3.4rem,6.4vw,6.2rem)]"
          lines={HEADLINE}
        />
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.75, duration: 1 }}
          className="mt-3 max-w-xl text-[0.88rem] leading-relaxed text-balance text-bone/85 sm:mt-5 sm:text-[0.95rem]"
        >
          Kilo karahis cooked to order in a heavy iron wok. Whole chargha, fried
          or steam-roasted. Nihari that started the night before. Levenshulme,
          seven days a week — hours below.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.9, duration: 1 }}
          className="mt-5 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
        >
          <Magnetic>
            <Button asChild variant="sweep" size="hero">
              <a href={EXCLUDED_ROUTES.booking} data-cursor="Book">
                <span className="relative z-10">Book a table</span>
                <span className="absolute inset-0 -translate-y-full bg-blood transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              </a>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild variant="outline" size="hero">
              <a href={EXCLUDED_ROUTES.menu} data-cursor="Menu">
                See the menu
              </a>
            </Button>
          </Magnetic>
          <HalalMark className="col-span-2 justify-self-center sm:ml-1" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.05, duration: 1 }}
        className="relative z-10 border-t border-cream/10 bg-ink/45 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 divide-x divide-cream/10 px-5 sm:px-8 lg:grid-cols-4">
          {FACTS.map(({ label, value }) => (
            <div key={label} className="px-3 py-2.5 first:pl-0 sm:py-5">
              <p className="eyebrow text-ash">{label}</p>
              <p className="font-display mt-1 text-[0.8rem] text-cream sm:mt-1.5 sm:text-[clamp(0.95rem,1.6vw,1.35rem)]">
                {value}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        key={`cue-${motionKey}`}
        aria-hidden
        style={reduced ? undefined : { opacity: copyOpacity }}
        className="pointer-events-none absolute right-8 bottom-32 hidden flex-col items-center gap-2 xl:flex"
      >
        <span className="eyebrow text-cream/40 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative block h-12 w-px overflow-hidden bg-cream/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-5 bg-red"
            animate={{ y: [-20, 48] }}
            transition={{
              duration: 1.9,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </span>
      </motion.div>
    </section>
  );
}

/** Colour grading stacked over the film so the copy stays legible. */
function HeroGrading() {
  return (
    <>
      <div className="absolute inset-0 bg-ink/30 sm:bg-ink/28" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 85% at 50% 46%, transparent 34%, rgba(10,10,11,0.3) 74%, rgba(10,10,11,0.72) 100%)",
        }}
      />
      <div
        className="absolute inset-0 sm:hidden"
        style={{
          background:
            "linear-gradient(0deg, rgba(10,10,11,0.9) 0%, rgba(10,10,11,0.74) 34%, rgba(10,10,11,0.42) 58%, transparent 80%)",
        }}
      />
      <div
        className="absolute inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(75% 95% at 0% 100%, rgba(10,10,11,0.88) 0%, rgba(10,10,11,0.6) 42%, transparent 100%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/55" />
      <div
        className="absolute inset-0 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(70% 55% at 58% 52%, rgba(255,106,31,0.2), transparent 72%)",
        }}
      />
    </>
  );
}
