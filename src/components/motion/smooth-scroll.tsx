"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { scrollVelocity } from "@/lib/scroll-velocity";

const ANCHOR_OFFSET = -20;
const VELOCITY_DECAY = 0.86;

function resolveHashTarget(event: MouseEvent) {
  if (!(event.target instanceof Element)) return null;
  const href = event.target
    .closest('a[href^="#"], a[href^="/#"]')
    ?.getAttribute("href");
  if (!href) return null;
  if (href.startsWith("/#") && window.location.pathname !== "/") return null;

  const hash = href.slice(href.indexOf("#"));
  return hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
}

export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      scrollVelocity.set(0);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      touchMultiplier: 1.6,
      allowNestedScroll: true,
    });
    lenis.on("scroll", ({ velocity }) => scrollVelocity.set(velocity));

    let frame = 0;
    let decayOnThisFrame = false;
    const tick = (time: number) => {
      lenis.raf(time);
      if (decayOnThisFrame) {
        scrollVelocity.set(scrollVelocity.get() * VELOCITY_DECAY);
      }
      decayOnThisFrame = !decayOnThisFrame;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onClick = (event: MouseEvent) => {
      const target = resolveHashTarget(event);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: ANCHOR_OFFSET });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}
