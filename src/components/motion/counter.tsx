"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

interface CounterProps {
  to: number;
  suffix?: string;
  duration?: number;
}

/** Counts up from zero once scrolled into view. */
export function Counter({ to, suffix = "", duration = 1.8 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced || !inView) return;

    const render = (value: number) => {
      element.textContent = `${value.toFixed(0)}${suffix}`;
    };
    const startedAt = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / (duration * 1000));
      render(to * (progress === 1 ? 1 : 1 - 2 ** (-10 * progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      render(to);
    };
  }, [duration, inView, reduced, suffix, to]);

  return <span ref={ref}>{`${to}${suffix}`}</span>;
}
