import { Marquee } from "@/components/motion/marquee";
import { RESTAURANT } from "@/data/restaurant";

const REPEATS = ["a", "b", "c", "d", "e", "f"];

export function TaglineTicker() {
  return (
    <div className="border-y border-cream/10 bg-red py-4">
      <Marquee duration={30} reverse>
        {REPEATS.map((id) => (
          <span key={id} className="flex items-center gap-8 px-8">
            <span className="font-script text-[clamp(1.2rem,2.6vw,2rem)] text-cream">
              {RESTAURANT.tagline}
            </span>
            <span className="size-1.5 rotate-45 bg-cream/60" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
