"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { scrollIntensity } from "@/lib/scroll-velocity";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration: number;
  reverse?: boolean;
}

const MAX_SPEED_BOOST = 0.6;

/** Endless ticker: pauses on hover and speeds up while the page scrolls. */
export function Marquee({ children, duration, reverse = false }: MarqueeProps) {
  const reduced = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group || reduced) return;

    let width = group.offsetWidth;
    const observer = new ResizeObserver(() => {
      width = group.offsetWidth;
    });
    observer.observe(group);

    const direction = reverse ? -1 : 1;
    let offset = 0;
    let speed = 1;
    let paused = false;
    let previous = performance.now();
    let frame = 0;
    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };
    track.addEventListener("pointerenter", pause);
    track.addEventListener("pointerleave", resume);

    const tick = (now: number) => {
      const delta = Math.min(50, now - previous) / 1000;
      previous = now;
      if (!paused && width > 0) {
        const targetSpeed = 1 + scrollIntensity() * MAX_SPEED_BOOST;
        speed += (targetSpeed - speed) * Math.min(1, 4 * delta);
        offset += (width / duration) * speed * delta * direction;
        offset = ((offset % width) + width) % width;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      track.removeEventListener("pointerenter", pause);
      track.removeEventListener("pointerleave", resume);
    };
  }, [duration, reduced, reverse]);

  return (
    <div className="overflow-hidden" aria-hidden>
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div ref={groupRef} className="flex shrink-0 items-center">
          {children}
        </div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  );
}
