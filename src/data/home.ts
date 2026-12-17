import type { ImageName } from "./images";

export interface Chapter {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  body: string;
  accent: string;
  price: string;
  image: ImageName;
}

export interface RailItem {
  name: string;
  price: string;
  note: string;
  image: ImageName;
}

export interface GroupOffer {
  title: string;
  price: string;
  audience: string;
  description: string;
  image: ImageName;
}

export interface Pillar {
  title: string;
  kicker: string;
  description: string;
}

export interface Review {
  quote: string;
  source: string;
}

export const DISH_TICKER = [
  "Karahi",
  "Chargha",
  "Nihari",
  "Haleem",
  "Seekh Kebab",
  "Paya",
  "Brohi White",
  "Biryani",
  "Lahori Fish",
  "Kunna",
];

export const PILLARS: Pillar[] = [
  {
    title: "Fire",
    kicker: "Clay oven",
    description:
      "Kebabs and tikka go onto the wall of a working tandoor. Chargha meets hot oil. Nothing here is finished in a microwave.",
  },
  {
    title: "Fresh",
    kicker: "To order",
    description:
      "Karahi is not batch-cooked and held. Your kilo starts when you order it, which is why it takes a little while — and why it tastes like it does.",
  },
  {
    title: "Share",
    kicker: "By the kilo",
    description:
      "The menu is built around the middle of the table: kilo karahis, jugs of lassi, platters and tawas. Eating alone here is possible but slightly beside the point.",
  },
  {
    title: "Halal",
    kicker: "Certified",
    description:
      "Everything on the menu is halal, all day, without exception. There is a prayer room on site and parking at the rear.",
  },
];

export const CHAPTERS: Chapter[] = [
  {
    numeral: "I",
    id: "chargha",
    title: "Chargha",
    subtitle: "The whole bird",
    body: "A whole chicken, marinated to the bone, then either dropped into hot oil until the skin cracks, or steam-roasted in the degh until it falls apart. It is not a portion. It arrives whole and you take it apart with your hands.",
    accent: "Fried or steam-roasted",
    price: "from £8",
    image: "chargha",
  },
  {
    numeral: "II",
    id: "karahi",
    title: "The Karahi",
    subtitle: "Sold by the kilo",
    body: "No pre-made sauce, no holding pot. A kilo of meat goes into a heavy iron wok when you order it, and comes out when the oil separates and rises. Tomato, chilli, butter or boneless — the difference is real, not a menu name.",
    accent: "Cooked to order",
    price: "£27–£35 per kg",
    image: "lamb-karahi",
  },
  {
    numeral: "III",
    id: "brohi",
    title: "Brohi White",
    subtitle: "Balochistan, not Punjab",
    body: "The karahi with no tomato in it. Yoghurt, cream, green chilli and white pepper build a pale, mild, deeply aromatic sauce — a Brohi dish cooked Balochistan-style. Order it once and you will spend a while explaining it to people.",
    accent: "New this year",
    price: "£24–£30 per kg",
    image: "brohi",
  },
  {
    numeral: "IV",
    id: "tawa",
    title: "The Tawa",
    subtitle: "For the whole table",
    body: "One griddle carrying chicken legs, lamb chops, wings and seekh kebab, with two curries, rice and chips alongside. It is the order you place when the table has stopped being a table and started being an occasion.",
    accent: "Signature Lahori Tawa",
    price: "£60",
    image: "platter",
  },
  {
    numeral: "V",
    id: "slow",
    title: "Slow Fire",
    subtitle: "Started the night before",
    body: "Nihari, haleem, paya, hareesa, Chinioti kunna. Nothing here can be hurried. These are the dishes Lahore eats early in the morning and late at night, and they taste of hours, not minutes.",
    accent: "Nihari · Haleem · Paya · Kunna",
    price: "£10–£12",
    image: "nihari",
  },
];

export const GRILL_RAIL: RailItem[] = [
  {
    name: "Lamb Seekh Kebab",
    price: "£6",
    note: "Minced lamb, pressed onto skewers and stuck to the tandoor wall.",
    image: "seekh-kebab",
  },
  {
    name: "Lamb Chops",
    price: "£12",
    note: "Marinated overnight, grilled hard so the fat crisps at the edge.",
    image: "lamb-chops",
  },
  {
    name: "Chicken Tikka",
    price: "£7.50",
    note: "Yoghurt and chilli marinade, charred over open flame.",
    image: "chicken-tikka",
  },
  {
    name: "Fried Chargha",
    price: "£9",
    note: "A whole bird, spiced to the bone, dropped into hot oil until the skin cracks.",
    image: "chargha",
  },
  {
    name: "Lahori Fried Fish",
    price: "£22",
    note: "On the bone, in spices and gram flour, deep fried until it shatters.",
    image: "lahori-fish",
  },
  {
    name: "Chicken Wings",
    price: "£5",
    note: "Straight off the grill, hot enough to burn your fingers.",
    image: "wings",
  },
  {
    name: "Roghni Kulcha",
    price: "£1.80",
    note: "Slapped onto the clay wall and pulled off blistered.",
    image: "naan-seeded",
  },
];

export const GROUP_OFFERS: GroupOffer[] = [
  {
    title: "Signature Tawa",
    price: "£60",
    audience: "For the whole table",
    description:
      "One griddle: chicken legs, lamb chops, wings, seekh kebab, two curries, rice and chips.",
    image: "platter",
  },
  {
    title: "Jumbo Platter",
    price: "£45",
    audience: "The whole grill",
    description:
      "Fish, seekh kebab, lamb chops, lamb tikka, chicken tikka, chicken leg, malai boti, wings and samosa.",
    image: "seekh-kebab",
  },
  {
    title: "Kilo Karahi",
    price: "from £27",
    audience: "The middle of the table",
    description:
      "A full kilo, cooked to order. Lamb or chicken; tomato, chilli, butter or boneless.",
    image: "lamb-karahi",
  },
];

export const REVIEWS: Review[] = [
  {
    quote:
      "Probably the only authentic Lahori-style karahi in the UK. The mixed grill is fantastic.",
    source: "Tripadvisor review",
  },
  {
    quote:
      "One of the best karahi chicken dishes in the country. We drive over just for it.",
    source: "Tripadvisor review",
  },
  {
    quote:
      "Best Pakistani restaurant in Manchester — the mutton karahi is outstanding.",
    source: "Tripadvisor review",
  },
];

export const AMENITIES = [
  "Halal certified",
  "Prayer room on site",
  "Car park at the rear",
  "Vegetarian & vegan dishes",
  "Family and group tables",
  "Takeaway available",
];
