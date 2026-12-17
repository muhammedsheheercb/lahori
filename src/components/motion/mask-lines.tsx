"use client";

import { motion, useInView } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { EASE_OUT_EXPO } from "@/lib/easing";

interface MaskLinesProps {
  lines: { id: string; content: ReactNode }[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

const STAGGER = 0.09;

/** Headline whose lines slide up from behind a mask, one after another. */
export function MaskLines({
  lines,
  className,
  lineClassName = "",
  delay = 0,
}: MaskLinesProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  return (
    <div ref={ref} className={className}>
      {lines.map(({ id, content }, index) => (
        <span key={id} className="line-mask">
          {reduced ? (
            <span className={`block ${lineClassName}`}>{content}</span>
          ) : (
            <motion.span
              className={`block ${lineClassName}`}
              initial={{ y: "110%" }}
              animate={inView ? { y: "0%" } : undefined}
              transition={{
                duration: 1.05,
                delay: delay + index * STAGGER,
                ease: EASE_OUT_EXPO,
              }}
            >
              {content}
            </motion.span>
          )}
        </span>
      ))}
    </div>
  );
}
