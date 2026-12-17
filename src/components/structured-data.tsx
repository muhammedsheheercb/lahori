import { OPENING_HOURS, RESTAURANT } from "@/data/restaurant";

const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT.name,
  servesCuisine: ["Pakistani", "Lahori", "Halal"],
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    streetAddress: RESTAURANT.address,
    addressCountry: "GB",
  },
  openingHoursSpecification: OPENING_HOURS.map(({ day, open, close }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: day,
    opens: open,
    closes: close,
  })),
  slogan: RESTAURANT.tagline,
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: static, trusted JSON-LD
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
