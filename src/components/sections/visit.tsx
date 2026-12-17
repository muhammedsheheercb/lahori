import { Drift } from "@/components/motion/drift";
import { EmberWipe } from "@/components/motion/ember-wipe";
import { Magnetic } from "@/components/motion/magnetic";
import { MaskLines } from "@/components/motion/mask-lines";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { AMENITIES } from "@/data/home";
import { OPENING_HOURS, RESTAURANT } from "@/data/restaurant";
import { EXCLUDED_ROUTES, LINKS } from "@/data/site";
import { formatTime, getOpenStatus } from "@/lib/opening-hours";

const HEADLINE = [
  { id: "levenshulme", content: "Levenshulme," },
  {
    id: "manchester",
    content: <span className="text-red">Manchester</span>,
  },
];

export function Visit() {
  return (
    <section id="visit" className="relative bg-ink py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <SectionEyebrow text="Find us" />
        <MaskLines
          className="mt-8"
          lineClassName="font-display t-giant text-cream"
          lines={HEADLINE}
        />
        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-16">
          <Drift from={5} to={-5} className="lg:col-span-5">
            <VisitDetails />
          </Drift>
          <Drift from={-5} to={5} className="lg:col-span-7">
            <VisitGallery />
          </Drift>
        </div>
      </div>
    </section>
  );
}

function VisitDetails() {
  const status = getOpenStatus(new Date());

  return (
    <>
      <Reveal>
        <div className="border-t border-cream/15 pt-7">
          <p className="eyebrow text-ash">Address</p>
          <a
            href={LINKS.maps}
            target="_blank"
            rel="noreferrer noopener"
            data-cursor="Map"
            className="font-display mt-3 block min-h-11 py-1 text-[clamp(1.3rem,2.2vw,1.9rem)] leading-tight text-cream transition-colors hover:text-red"
          >
            {RESTAURANT.address}
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-9 border-t border-cream/15 pt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="eyebrow text-ash">Opening hours</p>
            {status && (
              <p className="flex items-center gap-2 text-xs text-bone/70">
                <span
                  className={`size-1.5 rounded-full ${status.open ? "bg-mint" : "bg-ash"}`}
                  aria-hidden
                />
                {status.label}
              </p>
            )}
          </div>
          <ul className="mt-4 space-y-2.5">
            {OPENING_HOURS.map(({ day, open, close }) => (
              <li key={day} className="flex items-baseline gap-3 text-sm">
                <span className="w-28 shrink-0 text-bone/70">{day}</span>
                <span className="h-px flex-1 bg-cream/10" aria-hidden />
                <span className="text-cream tabular-nums">
                  {`${formatTime(open)} – ${formatTime(close)}`}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ash">Book ahead on busy weekends.</p>
        </div>
      </Reveal>

      <Reveal delay={0.18}>
        <div className="mt-9 border-t border-cream/15 pt-7">
          <p className="eyebrow text-ash">Good to know</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {AMENITIES.map((amenity) => (
              <li
                key={amenity}
                className="rounded-full border border-cream/15 px-3.5 py-1.5 text-xs text-bone/75"
              >
                {amenity}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.24}>
        <div className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <Button asChild>
              <a href={EXCLUDED_ROUTES.booking} data-cursor="Book">
                Book a table
              </a>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild variant="outline">
              <a href={LINKS.maps} target="_blank" rel="noreferrer noopener">
                Open in maps
              </a>
            </Button>
          </Magnetic>
        </div>
      </Reveal>
    </>
  );
}

function VisitGallery() {
  return (
    <>
      <Reveal>
        <EmberWipe className="rounded-sm" duration={1.8}>
          <ParallaxImage
            name="room"
            alt="Warm lamplight against brick, in the style of the dining room"
            className="aspect-16/10 w-full"
            sizes="(min-width: 1024px) 58vw, 100vw"
            imageClassName="tone-warm"
            distance={40}
          />
        </EmberWipe>
      </Reveal>
      <div className="mt-6 grid grid-cols-2 gap-6">
        <Reveal delay={0.08}>
          <ParallaxImage
            name="minar"
            alt="Minar-e-Pakistan, Lahore"
            className="aspect-4/3 w-full rounded-sm"
            sizes="(min-width: 1024px) 29vw, 50vw"
            imageClassName="tone-dark"
            distance={26}
          />
        </Reveal>
        <Reveal delay={0.14}>
          <ParallaxImage
            name="badshahi"
            alt="Badshahi Mosque, Lahore"
            className="aspect-4/3 w-full rounded-sm"
            sizes="(min-width: 1024px) 29vw, 50vw"
            imageClassName="tone-dark"
            distance={26}
          />
        </Reveal>
      </div>
      <Reveal delay={0.18}>
        <div className="relative mt-6 aspect-21/9 w-full overflow-hidden rounded-sm border border-cream/10">
          <iframe
            title={`Map showing ${RESTAURANT.name}, ${RESTAURANT.address}`}
            src={LINKS.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 size-full border-0 contrast-[1.06] grayscale-[0.3] hue-rotate-180 invert-[0.92]"
          />
        </div>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="mt-5 text-xs leading-relaxed text-ash">
          {RESTAURANT.address} sits on the Levenshulme stretch of the A6, ten
          minutes south of the city centre, with parking at the rear and
          Levenshulme station a short walk away.
        </p>
      </Reveal>
    </>
  );
}
