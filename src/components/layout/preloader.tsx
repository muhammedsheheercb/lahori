"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/ui/brand";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { EASE_IN_OUT_CIRC } from "@/lib/easing";

const WORDS = ["کڑاہی", "Karahi", "چرغہ", "Chargha", "Lahori"];
const COUNT_DURATION_MS = 1900;
const FAILSAFE_MS = 2300;
const UNMOUNT_DELAY_MS = 1800;

const curtain = { duration: 1, ease: EASE_IN_OUT_CIRC };

/** Counts to 100 over the wordmark, then splits open like a curtain. */
export function Preloader() {
  const reduced = usePrefersReducedMotion();
  const [finished, setFinished] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) return;

    document.body.style.overflow = "hidden";
    const startedAt = performance.now();
    let frame = 0;
    let removal = 0;

    const finish = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(removal);
      setProgress(100);
      setFinished(true);
      document.body.style.overflow = "";
      removal = window.setTimeout(() => setRemoved(true), UNMOUNT_DELAY_MS);
    };
    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startedAt) / COUNT_DURATION_MS);
      setProgress(Math.round(100 * (1 - (1 - elapsed) ** 3)));
      if (elapsed < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(finish, FAILSAFE_MS);
    window.addEventListener("pointerdown", finish, { once: true });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
      window.clearTimeout(removal);
      window.removeEventListener("pointerdown", finish);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  if (reduced || removed) return null;

  const word =
    WORDS[
      Math.min(WORDS.length - 1, Math.floor((progress / 100) * WORDS.length))
    ];

  return (
    <AnimatePresence>
      {!finished && (
        <motion.div
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-ink motion-reduce:hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-ink"
            exit={{ y: "-100%" }}
            transition={curtain}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
            exit={{ y: "100%" }}
            transition={curtain}
          />
          <motion.div
            className="relative z-10 flex flex-col items-center gap-8"
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45 }}
          >
            <Wordmark size="lg" />
            <div className="h-6 overflow-hidden">
              <motion.span
                key={word}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="eyebrow block text-bone/70"
              >
                {word}
              </motion.span>
            </div>
            <div className="relative h-px w-56 bg-cream/12 sm:w-80">
              <div
                className="absolute inset-y-0 left-0 bg-red"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-display text-sm text-cream/40 tabular-nums">
              {String(progress).padStart(3, "0")}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
