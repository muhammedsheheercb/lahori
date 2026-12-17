import { Drift } from "@/components/motion/drift";
import { Reveal } from "@/components/motion/reveal";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { REVIEWS } from "@/data/home";

export function Reviews() {
  return (
    <section className="relative border-y border-cream/10 bg-char py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <SectionEyebrow text="What people say" />
        <div className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-3 lg:gap-14">
          {REVIEWS.map(({ quote, source }, index) => {
            const drift = 6 - 4 * index;
            return (
              <Reveal key={quote} delay={0.08 * index}>
                <Drift from={drift} to={-drift}>
                  <figure className="h-full border-t border-cream/15 pt-7">
                    <span
                      className="font-display text-4xl leading-none text-red"
                      aria-hidden
                    >
                      “
                    </span>
                    <blockquote className="mt-3 text-[clamp(1.05rem,1.6vw,1.4rem)] leading-[1.45] text-cream">
                      {quote}
                    </blockquote>
                    <figcaption className="eyebrow mt-5 text-ash">
                      {source}
                    </figcaption>
                  </figure>
                </Drift>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.2}>
          <p className="mt-12 text-xs text-ash">
            Around 90% of roughly 600 reviewers say they would recommend us.
            Reviews are paraphrased from public listings.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
