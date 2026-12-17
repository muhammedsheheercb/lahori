"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EXCLUDED_ROUTES } from "@/data/site";
import { EASE_OUT_EXPO } from "@/lib/easing";

/** Sticky call to action on small screens once the hero has scrolled away. */
export function MobileBookingBar() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) =>
    setVisible(y > 0.85 * window.innerHeight),
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "120%" }}
          animate={{ y: "0%" }}
          exit={{ y: "120%" }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="pb-safe fixed inset-x-0 bottom-0 z-50 border-t border-cream/12 bg-ink/92 px-4 pt-3 backdrop-blur-xl lg:hidden"
        >
          <Button asChild size="block">
            <a href={EXCLUDED_ROUTES.booking}>Book a table</a>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
