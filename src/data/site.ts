export const SITE_URL = "https://www.lahorilevenshulme.co.uk";

const MAPS_QUERY = "Lahori%20karahi%2C%20824%20Stockport%20road";

export const LINKS = {
  maps: `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`,
  mapEmbed: `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`,
  facebook: "https://www.facebook.com/Lahorikarahii",
  instagram: "https://www.instagram.com/",
} as const;

/**
 * Deliberately not implemented. No route exists for these paths, so Next.js
 * answers with `app/not-found.tsx` and a genuine 404 status. They are linked
 * with plain anchors so the browser performs a full document request.
 */
export const EXCLUDED_ROUTES = {
  menu: "/menu",
  booking: "/table-booking",
} as const;

export const NAV_LINKS = [
  { href: "/#story", label: "Story" },
  { href: "/#signatures", label: "Signatures" },
  { href: EXCLUDED_ROUTES.menu, label: "Menu" },
  { href: "/#visit", label: "Visit" },
];

export const FOOTER_LINKS = [
  { href: "/#story", label: "Our story" },
  { href: "/#signatures", label: "Signatures" },
  { href: EXCLUDED_ROUTES.menu, label: "Full menu" },
  { href: "/#visit", label: "Find us" },
];

export const SOCIAL_LINKS = [
  { href: LINKS.facebook, label: "Facebook" },
  { href: LINKS.instagram, label: "Instagram" },
];
