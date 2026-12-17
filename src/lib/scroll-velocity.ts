import { motionValue } from "framer-motion";

const MAX_VELOCITY = 160;

/** Raw Lenis velocity, shared so the marquees can react to scrolling. */
export const scrollVelocity = motionValue(0);

/** 0–1: how hard the page is being scrolled, in either direction. */
export function scrollIntensity() {
  return Math.min(1, Math.abs(scrollVelocity.get()) / MAX_VELOCITY);
}
