"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Counter } from "@/components/motion/counter";
import { EmberWipe } from "@/components/motion/ember-wipe";
import { MaskLines } from "@/components/motion/mask-lines";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { UrduMark } from "@/components/ui/brand";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const HEADLINE = [
  { id: "didnt", content: "We didn't" },
  { id: "bring", content: "bring a" },
  { id: "recipe", content: <span className="text-red">recipe.</span> },
];

const STATS = [
  { label: "Would recommend", to: 90, suffix: "%", duration: 1.8 },
  { label: "Reviews and counting", to: 600, suffix: "+", duration: 2.1 },
  { label: "The standard karahi", to: 1, suffix: "kg", duration: 1.2 },
];

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const insetRotate = useTransform(scrollYProgress, [0, 1], [-6, 4]);
  const motionKey = reduced ? "static" : "animated";

  return (
    <section
      ref={ref}
      id="story"
      className="relative overflow-hidden bg-ink py-16 sm:py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-12">
          <motion.div
            key={`headline-${motionKey}`}
            style={reduced ? undefined : { y: copyY }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-1"
          >
            <SectionEyebrow text="The short version" />
            <MaskLines
              className="mt-7"
              lineClassName="font-display t-giant text-cream"
              lines={HEADLINE}
            />
          </motion.div>

          <div className="relative aspect-4/5 sm:aspect-3/2 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:h-full lg:min-h-[560px]">
            <motion.div
              key={`image-${motionKey}`}
              style={reduced ? undefined : { y: imageY }}
              className="h-full"
            >
              <EmberWipe className="h-full rounded-sm" duration={1.9}>
                <ParallaxImage
                  name="embers"
                  alt="Meat over glowing charcoal in the grill"
                  className="h-full w-full"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  imageClassName="tone-warm"
                  distance={40}
                />
              </EmberWipe>
            </motion.div>
            <motion.div
              key={`inset-${motionKey}`}
              style={reduced ? undefined : { rotate: insetRotate }}
              className="absolute -bottom-8 -left-4 w-[42%] max-w-[240px] sm:-left-8 lg:-left-14"
            >
              <ParallaxImage
                name="chargha"
                alt="A whole chargha, roasted and plated"
                className="aspect-square w-full rounded-sm ring-1 ring-cream/15"
                sizes="(min-width: 1024px) 22vw, 46vw"
                distance={38}
              />
            </motion.div>
          </div>

          <motion.div
            key={`copy-${motionKey}`}
            style={reduced ? undefined : { y: copyY }}
            className="lg:col-span-5 lg:col-start-1 lg:row-start-2"
          >
            <Reveal delay={0.05}>
              <p className="font-display text-[clamp(1.4rem,2.6vw,2.4rem)] leading-[1.1] text-cream">
                We brought the city.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-[0.95rem] leading-relaxed text-bone/80">
                <p>
                  Lahore does not really do subtle. It is a city that eats in
                  the street until two in the morning, that argues about which
                  karahi is the real one, that puts a whole chicken in front of
                  you and expects you to get on with it.
                </p>
                <p>
                  That is the food we cook in Levenshulme. Our chefs are from
                  Lahore, and they cook the way they cooked at home — a kilo at
                  a time, in a heavy wok, when you ask for it. No sauce base
                  sitting in a pot. No shortcut into a bowl.
                </p>
                <p className="text-cream/90">
                  People tell us it is the closest thing to Lahori karahi they
                  have found in this country. We would rather you came and
                  decided that yourself.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-cream/10 pt-7">
                {STATS.map(({ label, ...counter }) => (
                  <div key={label}>
                    <p className="font-display text-[2.4rem] leading-none text-red">
                      <Counter {...counter} />
                    </p>
                    <p className="eyebrow mt-1.5 text-ash">{label}</p>
                  </div>
                ))}
                <div className="ml-auto hidden xl:block">
                  <UrduMark />
                </div>
              </div>
            </Reveal>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
