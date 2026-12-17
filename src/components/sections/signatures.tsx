"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { MaskLines } from "@/components/motion/mask-lines";
import { Reveal } from "@/components/motion/reveal";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { CHAPTERS } from "@/data/home";
import { SignatureChapter } from "./signature-chapter";
import { SignatureStage } from "./signature-stage";

const HEADLINE = [
  { id: "five", content: "Five things" },
  {
    id: "worth",
    content: <span className="text-red">worth the drive</span>,
  },
];

export function Signatures() {
  const chaptersRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: chaptersRef,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const index = Math.floor(progress * CHAPTERS.length);
    setActiveIndex(Math.min(CHAPTERS.length - 1, Math.max(0, index)));
  });

  return (
    <section
      id="signatures"
      className="relative bg-ink py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <SectionEyebrow text="What to order" />
        <MaskLines
          className="mt-8"
          lineClassName="font-display t-giant text-cream"
          lines={HEADLINE}
        />
        <Reveal delay={0.1}>
          <p className="mt-7 max-w-lg text-[0.95rem] leading-relaxed text-bone/75">
            The full menu runs to well over a hundred dishes. If it is your
            first time, these are the five the kitchen would put in front of
            you.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-10 max-w-[1600px] px-5 sm:mt-16 sm:px-8 lg:mt-24">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          <div ref={chaptersRef} className="lg:col-span-6">
            {CHAPTERS.map((chapter) => (
              <SignatureChapter key={chapter.id} chapter={chapter} />
            ))}
          </div>
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-0 flex h-svh items-center">
              <SignatureStage activeIndex={activeIndex} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
