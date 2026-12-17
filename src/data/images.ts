/** Intrinsic sizes of the original photography in /public/img. */
export const IMAGES = {
  badshahi: { width: 1400, height: 927 },
  brohi: { width: 1067, height: 1600 },
  chargha: { width: 1400, height: 1050 },
  "chicken-tikka": { width: 1200, height: 1600 },
  embers: { width: 1400, height: 933 },
  "hero-film": { width: 1280, height: 720 },
  "hero-film-portrait": { width: 720, height: 1280 },
  "lahori-fish": { width: 1262, height: 1600 },
  "lamb-chops": { width: 1400, height: 932 },
  "lamb-karahi": { width: 1400, height: 779 },
  minar: { width: 1200, height: 1600 },
  "naan-seeded": { width: 1400, height: 933 },
  nihari: { width: 1067, height: 1600 },
  platter: { width: 1400, height: 933 },
  room: { width: 1397, height: 1600 },
  "seekh-kebab": { width: 1400, height: 947 },
  "table-video": { width: 1600, height: 900 },
  wings: { width: 1400, height: 933 },
} as const;

export type ImageName = keyof typeof IMAGES;

export function imageProps(name: ImageName) {
  return { src: `/img/${name}.webp`, ...IMAGES[name] };
}
