import { site } from "@/content/site";

const DAY_MAP: Record<number, string> = {
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
  7: "Sunday",
};

export function buildLocalBusinessJsonLd() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cleitonbarber.pt";
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${baseUrl}/#barbearia`,
    name: site.name,
    description: site.description,
    url: baseUrl,
    image: `${baseUrl}/images/trabalhos/trabalho-01.jpg`,
    logo: `${baseUrl}/icon.png`,
    telephone: site.phoneDisplay,
    email: site.email,
    priceRange: "€€",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenida Nuno Álvares 8M, Loja 1",
      postalCode: "6000-083",
      addressLocality: "Castelo Branco",
      addressCountry: "PT",
    },
    areaServed: "Castelo Branco",
    hasMap: site.mapsQuery,
    sameAs: [site.instagram, site.facebook],
    openingHoursSpecification: site.hours
      .filter((h) => h.open && h.close)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${DAY_MAP[h.day]}`,
        opens: h.open,
        closes: h.close,
      })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.googleRating,
      reviewCount: site.googleReviewCount,
      bestRating: 5,
      worstRating: 1,
    },
  };
}
