import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileBookingBar } from "@/components/layout/mobile-booking-bar";
import { Preloader } from "@/components/layout/preloader";
import { Cursor } from "@/components/motion/cursor";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { DishTicker } from "@/components/sections/dish-ticker";
import { GrillRail } from "@/components/sections/grill-rail";
import { GroupOffers } from "@/components/sections/group-offers";
import { Hero } from "@/components/sections/hero";
import { Invite } from "@/components/sections/invite";
import { Pillars } from "@/components/sections/pillars";
import { Reviews } from "@/components/sections/reviews";
import { Signatures } from "@/components/sections/signatures";
import { Story } from "@/components/sections/story";
import { TaglineTicker } from "@/components/sections/tagline-ticker";
import { Visit } from "@/components/sections/visit";
import { StructuredData } from "@/components/structured-data";

// Keeps the "Opens today at …" label in the Visit section fresh.
export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <SmoothScroll />
      <Cursor />
      <Preloader />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <DishTicker />
        <Story />
        <Pillars />
        <Signatures />
        <GrillRail />
        <Invite />
        <GroupOffers />
        <TaglineTicker />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <MobileBookingBar />
    </>
  );
}
