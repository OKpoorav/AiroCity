import { destinations, formatFee } from "@/lib/destinations";
import { site } from "@/lib/site";

/**
 * Schema.org graph for the home page. Every value here is either published on
 * airocity.in or derived from the fee table on this page — search results are
 * not the place to state something the business hasn't.
 */
export function StructuredData({ faqs }: { faqs: { q: string; a: string }[] }) {
  const organization = {
    "@type": "TravelAgency",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    slogan: site.tagline,
    url: site.url,
    logo: `${site.url}${site.logo}`,
    image: `${site.url}${site.logo}`,
    foundingDate: site.founded,
    telephone: site.phone,
    email: site.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHours: site.openingHours,
    areaServed: { "@type": "Country", name: "India" },
    sameAs: [...site.social],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        contactType: "customer service",
        availableLanguage: ["en", "hi"],
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        contactType: "sales",
        name: "B2B partner desk",
        availableLanguage: ["en", "hi"],
        areaServed: "IN",
      },
    ],
    department: site.branches.map((city) => ({
      "@type": "TravelAgency",
      name: `${site.name} — ${city}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressCountry: "IN",
      },
    })),
  };

  const catalogue = {
    "@type": "OfferCatalog",
    name: "Visa filing by destination",
    itemListElement: destinations.map((d) => ({
      "@type": "Offer",
      name: `${d.country} ${d.category.toLowerCase()} visa — ${d.issuedAs}`,
      priceCurrency: d.currency,
      price: d.fee,
      description: `${d.category} visa for ${d.officialName}, issued as ${d.issuedAs}. Processing time ${d.processing}. Fee quoted ${formatFee(d)}.`,
      areaServed: { "@type": "Country", name: d.officialName },
      seller: { "@id": `${site.url}/#organization` },
    })),
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-IN",
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      website,
      faqPage,
      { ...catalogue, "@id": `${site.url}/#catalogue` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Schema is generated from our own data, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
