"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/use-media-query";

interface DriftProps {
  children: ReactNode;
  /** Vertical offset (% of own height) on entering the viewport. */
  from: number;
  /** Vertical offset (% of own height) on leaving the viewport. */
  to: number;
  className?: string;
}

/** Desktop-only parallax drift tied to the element's scroll progress. */
export function Drift({ children, from, to, className }: DriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const active = useIsDesktop() && !reduced;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${from}%`, `${to}%`]);

  return (
    <motion.div
      ref={ref}
      style={active ? { y } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
