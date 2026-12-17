"use client";

import { motion, useInView } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { EASE_BURN } from "@/lib/easing";
import { cn } from "@/lib/utils";

interface EmberWipeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration: number;
}

// The glow is 30% of the frame wide and travels from -32% to 104% of it.
// Expressed in its own width so it runs on `transform`, without layout shifts.
const GLOW_START = `${(-32 / 30) * 100}%`;
const GLOW_END = `${(104 / 30) * 100}%`;

/** Burns the content in from the left, with a glowing edge leading the mask. */
export function EmberWipe({
  children,
  className,
  delay = 0,
  duration,
}: EmberWipeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-12% 0px -12% 0px" });
  const transition = { duration, delay, ease: EASE_BURN };

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {reduced ? (
        <div className="size-full">{children}</div>
      ) : (
        <>
          <motion.div
            className="ember-wipe size-full"
            initial={{ "--burn-pos": "0%" }}
            animate={inView ? { "--burn-pos": "100%" } : undefined}
            transition={transition}
          >
            {children}
          </motion.div>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-[30%] mix-blend-screen blur-[18px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,106,31,0.42) 55%, rgba(255,206,90,0.72) 82%, transparent)",
            }}
            initial={{ x: GLOW_START, opacity: 0 }}
            animate={
              inView ? { x: GLOW_END, opacity: [0, 1, 1, 0] } : undefined
            }
            transition={transition}
          />
        </>
      )}
    </div>
  );
}
