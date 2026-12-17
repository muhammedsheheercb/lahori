import { Marquee } from "@/components/motion/marquee";
import { DISH_TICKER } from "@/data/home";

export function DishTicker() {
  return (
    <div className="relative border-y border-cream/10 bg-char py-4 sm:py-7">
      <Marquee duration={46}>
        {DISH_TICKER.map((dish) => (
          <span key={dish} className="flex items-center">
            <span className="font-display px-6 text-[clamp(1.6rem,4.2vw,3.6rem)] text-cream/85 sm:px-9">
              {dish}
            </span>
            <span className="size-1.5 shrink-0 rotate-45 bg-red" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
