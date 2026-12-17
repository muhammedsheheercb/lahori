import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { Header } from "@/components/layout/header";
import { Cursor } from "@/components/motion/cursor";
import { Magnetic } from "@/components/motion/magnetic";
import { MaskLines } from "@/components/motion/mask-lines";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { imageProps } from "@/data/images";

export const metadata: Metadata = {
  title: "404: This page could not be found.",
};

const HEADLINE = [
  { id: "code", content: "404" },
  { id: "message", content: <span className="text-red">Not found</span> },
];

/**
 * Shared by every unknown URL, including the deliberately excluded menu and
 * booking routes.
 */
export default function NotFound() {
  return (
    <>
      <Cursor />
      <Header delay={0.1} />
      <main className="relative flex min-h-svh items-end overflow-hidden sm:items-center">
        <div className="absolute inset-0" aria-hidden>
          <Image
            src={imageProps("embers").src}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="tone-warm object-cover"
          />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-ink/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/55" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pt-28 pb-14 sm:px-8 sm:pb-20">
          <SectionEyebrow text="Page not found" />
          <h1 aria-label="404 — Not found">
            <MaskLines
              className="mt-8"
              lineClassName="font-display t-giant text-cream"
              lines={HEADLINE}
            />
          </h1>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-lg text-[0.95rem] leading-relaxed text-bone/80">
              This page could not be found.
            </p>
            <div className="mt-8">
              <Magnetic>
                <Button asChild>
                  <Link href="/">Back to home</Link>
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
