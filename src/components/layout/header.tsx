"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import { useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Wordmark } from "@/components/ui/brand";
import { Button } from "@/components/ui/button";
import { EXCLUDED_ROUTES, NAV_LINKS } from "@/data/site";
import { EASE_OUT_EXPO } from "@/lib/easing";
import { MobileMenu } from "./mobile-menu";

const CONDENSE_AFTER_PX = 80;

interface HeaderProps {
  /** Seconds before the bar drops in; the default waits for the preloader. */
  delay?: number;
}

export function Header({ delay = 2.1 }: HeaderProps) {
  const pathname = usePathname();
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) =>
    setCondensed(y > CONDENSE_AFTER_PX),
  );

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay, ease: EASE_OUT_EXPO }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          condensed ? "bg-ink/82 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-8 ${
            condensed ? "py-3" : "py-5"
          }`}
        >
          <Link
            href="/"
            aria-label="Lahori — home"
            className="flex min-h-11 shrink-0 items-center"
          >
            <Wordmark size="sm" showSub={!condensed} />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`group eyebrow relative transition-colors hover:text-cream ${
                    active ? "text-cream" : "text-cream/70"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-red transition-all duration-400 group-hover:w-full ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic>
              <Button asChild size="sm">
                <a href={EXCLUDED_ROUTES.booking}>Book a table</a>
              </Button>
            </Magnetic>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="-mr-2 flex size-12 flex-col items-center justify-center gap-1.5 lg:hidden"
            >
              <span className="block h-px w-5 bg-cream" />
              <span className="block h-px w-5 bg-cream" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
