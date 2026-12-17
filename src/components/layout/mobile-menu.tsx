"use client";

import { motion } from "framer-motion";
import { HalalMark, UrduMark, Wordmark } from "@/components/ui/brand";
import { Button } from "@/components/ui/button";
import { RESTAURANT } from "@/data/restaurant";
import { EXCLUDED_ROUTES, NAV_LINKS } from "@/data/site";
import { EASE_IN_OUT_CIRC, EASE_OUT_EXPO } from "@/lib/easing";

const CLOSED = { clipPath: "inset(0 0 100% 0)" };
const OPEN = { clipPath: "inset(0 0 0% 0)" };

export function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={CLOSED}
      animate={OPEN}
      exit={CLOSED}
      transition={{ duration: 0.75, ease: EASE_IN_OUT_CIRC }}
      className="fixed inset-0 z-60 flex flex-col bg-ink lg:hidden"
    >
      <div className="flex items-center justify-between px-5 py-5 sm:px-8">
        <Wordmark size="sm" showSub={false} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="relative -mr-2 size-12"
        >
          <span className="absolute top-1/2 left-1/2 block h-px w-5 -translate-1/2 rotate-45 bg-cream" />
          <span className="absolute top-1/2 left-1/2 block h-px w-5 -translate-1/2 -rotate-45 bg-cream" />
        </button>
      </div>

      <nav
        className="flex flex-1 flex-col justify-center gap-2 px-5 sm:px-8"
        aria-label="Mobile"
      >
        {NAV_LINKS.map(({ href, label }, index) => (
          <motion.a
            key={href}
            href={href}
            onClick={onClose}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.24 + 0.07 * index,
              duration: 0.7,
              ease: EASE_OUT_EXPO,
            }}
            className="font-display t-big flex min-h-16 items-center border-b border-cream/10 text-cream/90"
          >
            {label}
          </motion.a>
        ))}
      </nav>

      <div className="pb-safe flex flex-col items-center gap-5 px-5 sm:px-8">
        <UrduMark />
        <HalalMark />
        <p className="text-center text-xs text-bone/60">{RESTAURANT.address}</p>
        <Button asChild size="block">
          <a href={EXCLUDED_ROUTES.booking}>Book a table</a>
        </Button>
      </div>
    </motion.div>
  );
}
