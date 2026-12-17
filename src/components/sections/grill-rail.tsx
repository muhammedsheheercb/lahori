"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MaskLines } from "@/components/motion/mask-lines";
import { Photo } from "@/components/ui/photo";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { GRILL_RAIL } from "@/data/home";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const HEADLINE = [{ id: "fire", content: "Straight off the fire" }];
const RAIL_END_PADDING = 64;

/** Vertical scroll drives a horizontal rail on desktop; swipeable elsewhere. */
export function GrillRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const reduced = usePrefersReducedMotion();
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const measure = () => {
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      setTravel(
        desktop
          ? Math.max(0, rail.scrollWidth - window.innerWidth + RAIL_END_PADDING)
          : 0,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -travel]), {
    stiffness: 120,
    damping: 28,
    mass: 0.5,
  });

  return (
    <section
      ref={sectionRef}
      id="grill"
      aria-label="From the grill"
      className="relative bg-char"
      style={
        travel && !reduced
          ? { height: `calc(100svh + ${travel}px)` }
          : undefined
      }
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:overflow-hidden lg:pt-16">
        <div className="mx-auto w-full max-w-[1600px] px-5 pt-20 sm:px-8 lg:pt-0 lg:pb-8">
          <SectionEyebrow text="The clay oven" />
          <div className="mt-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <MaskLines
              lineClassName="font-display text-[clamp(1.9rem,4vw,3.4rem)] text-cream"
              lines={HEADLINE}
            />
            <p className="max-w-sm text-sm leading-relaxed text-bone/70">
              Everything on this rail meets flame before it meets a plate.
              <span className="hidden lg:inline">
                {" "}
                Keep scrolling to move along it.
              </span>
            </p>
          </div>
        </div>

        <div className="mt-10 lg:mt-0">
          <motion.ul
            ref={railRef}
            style={reduced ? undefined : { x }}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:px-8 lg:snap-none lg:gap-8 lg:overflow-visible lg:px-8 lg:pb-0"
          >
            {GRILL_RAIL.map((dish, index) => (
              <li
                key={dish.name}
                className="w-[76vw] shrink-0 snap-center sm:w-[46vw] lg:w-[23vw]"
              >
                <article className="group" data-cursor={dish.price}>
                  <div className="relative aspect-4/5 overflow-hidden rounded-sm">
                    <Photo
                      name={dish.image}
                      alt={dish.name}
                      sizes="(min-width: 1024px) 23vw, 76vw"
                      className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <span className="font-display absolute top-4 left-4 text-sm text-cream/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                      <h3 className="font-display text-[clamp(1.3rem,2vw,1.9rem)] leading-none text-cream">
                        {dish.name}
                      </h3>
                      <span className="font-display shrink-0 text-saffron">
                        {dish.price}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-bone/65">
                    {dish.note}
                  </p>
                </article>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mx-auto hidden w-full max-w-[1600px] px-8 pt-7 lg:block">
          <div className="relative h-px w-full bg-cream/12">
            <motion.div
              className="absolute inset-y-0 left-0 w-full origin-left bg-red"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
