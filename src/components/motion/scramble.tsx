"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//<>*";
const FRAMES_PER_CHARACTER = 2.2;
const START_DELAY_MS = 34;
const FAILSAFE_MS = 2600;

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/** Decodes the text from random glyphs, left to right, once in view. */
export function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced || !inView) return;

    let frameCount = 0;
    let frame = 0;
    const tick = () => {
      element.textContent = [...text]
        .map((character, index) =>
          character === " " || frameCount > FRAMES_PER_CHARACTER * index + 6
            ? character
            : randomGlyph(),
        )
        .join("");
      frameCount += 1;
      if (frameCount < FRAMES_PER_CHARACTER * text.length + 8) {
        frame = requestAnimationFrame(tick);
      } else {
        element.textContent = text;
      }
    };

    const start = window.setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, START_DELAY_MS);
    const failsafe = window.setTimeout(() => {
      cancelAnimationFrame(frame);
      element.textContent = text;
    }, FAILSAFE_MS);

    return () => {
      window.clearTimeout(start);
      window.clearTimeout(failsafe);
      cancelAnimationFrame(frame);
      element.textContent = text;
    };
  }, [inView, reduced, text]);

  return <span ref={ref}>{text}</span>;
}
