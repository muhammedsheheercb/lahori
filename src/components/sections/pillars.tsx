import { Drift } from "@/components/motion/drift";
import { Reveal } from "@/components/motion/reveal";
import { PILLARS } from "@/data/home";

export function Pillars() {
  return (
    <section className="relative overflow-hidden border-y border-cream/10 bg-char">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid divide-y divide-cream/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {PILLARS.map(({ title, kicker, description }, index) => {
            const drift = index % 2 ? 7 : -7;
            return (
              <Reveal
                key={title}
                delay={0.07 * index}
                className="lg:px-10 lg:first:pl-0 lg:last:pr-0 xl:px-14"
              >
                <Drift from={drift} to={-drift}>
                  <div className="group relative h-full py-10 sm:py-12 lg:py-20">
                    <span className="eyebrow text-red">{`0${index + 1}`}</span>
                    <h3 className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.9] text-cream">
                      {title}
                    </h3>
                    <p className="eyebrow mt-2 text-saffron">{kicker}</p>
                    <p className="mt-5 text-sm leading-relaxed text-bone/70">
                      {description}
                    </p>
                    <span className="absolute bottom-0 left-0 h-px w-0 bg-red transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full lg:bottom-8" />
                  </div>
                </Drift>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
