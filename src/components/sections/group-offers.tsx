import { Drift } from "@/components/motion/drift";
import { EmberWipe } from "@/components/motion/ember-wipe";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { GROUP_OFFERS } from "@/data/home";

export function GroupOffers() {
  return (
    <section className="relative bg-ink py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-10">
          {GROUP_OFFERS.map((offer, index) => {
            const drift = 7 - 6 * index;
            return (
              <Reveal key={offer.title} delay={0.08 * index}>
                <Drift from={drift} to={-drift}>
                  <article className="group h-full" data-cursor={offer.price}>
                    <EmberWipe
                      className="rounded-sm"
                      delay={0.12 * index}
                      duration={1.5}
                    >
                      <ParallaxImage
                        name={offer.image}
                        alt={offer.title}
                        className="aspect-4/3 w-full"
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        distance={30}
                        scaleFrom={1.1}
                      />
                    </EmberWipe>
                    <div className="mt-6 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] text-cream transition-colors group-hover:text-red">
                        {offer.title}
                      </h3>
                      <span className="font-display shrink-0 text-lg text-saffron">
                        {offer.price}
                      </span>
                    </div>
                    <p className="eyebrow mt-2 text-ash">{offer.audience}</p>
                    <p className="mt-4 text-sm leading-relaxed text-bone/70">
                      {offer.description}
                    </p>
                  </article>
                </Drift>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
