"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskLines } from "@/components/motion/mask-lines";
import { Reveal } from "@/components/motion/reveal";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { BackgroundFilm } from "./background-film";

const HEADLINE = [
  { id: "kilo", content: "A kilo is" },
  { id: "portion", content: "not a portion." },
  {
    id: "invite",
    content: <span className="text-red">It's an invite.</span>,
  },
];

export function Invite() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const filmY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[86svh] items-center overflow-hidden"
    >
      <motion.div className="absolute inset-0 z-0" style={{ y: filmY }}>
        <BackgroundFilm
          src="/video/table.mp4"
          srcSmall="/video/table-sm.mp4"
          poster="table-video"
          alt="A grill loaded end to end with skewers"
          imageClassName="scale-110"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/40" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 py-20 sm:px-8 sm:py-24">
        <SectionEyebrow text="Bring people" />
        <MaskLines
          className="mt-8"
          lineClassName="font-display t-giant text-cream"
          lines={HEADLINE}
        />
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-lg text-[0.95rem] leading-relaxed text-bone/80">
            Almost nothing on this menu is designed to be eaten alone. The
            karahi comes by the kilo, the lassi comes by the jug, and the tawa
            arrives on a griddle the size of the table. Come hungry, and come
            with people.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
