/**
 * Destinations, fees and processing times as published on airocity.in.
 * Nothing here is estimated — if the source doesn't state it, we don't show it.
 */

export type Region =
  | "Middle East"
  | "Asia"
  | "Europe"
  | "Americas"
  | "Africa";

export type Destination = {
  slug: string;
  country: string;
  /** The consulate's own name for the country. */
  officialName: string;
  flag: string;
  region: Region;
  category: "Tourist" | "Business";
  /** How the visa is issued. */
  issuedAs: "e-Visa" | "Stamp" | "Normal";
  /** Verbatim from the fee table. */
  processing: string;
  fee: number;
  currency: "INR" | "EUR";
  popular?: boolean;
};

export const destinations: Destination[] = [
  {
    slug: "uae",
    country: "UAE",
    officialName: "United Arab Emirates",
    flag: "🇦🇪",
    region: "Middle East",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "2–3 working days",
    fee: 4868,
    currency: "INR",
    popular: true,
  },
  {
    slug: "singapore",
    country: "Singapore",
    officialName: "Republic of Singapore",
    flag: "🇸🇬",
    region: "Asia",
    category: "Business",
    issuedAs: "e-Visa",
    processing: "10–12 working days",
    fee: 3990,
    currency: "INR",
    popular: true,
  },
  {
    slug: "united-kingdom",
    country: "United Kingdom",
    officialName: "United Kingdom",
    flag: "🇬🇧",
    region: "Europe",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "30 working days",
    fee: 21786,
    currency: "INR",
    popular: true,
  },
  {
    slug: "usa",
    country: "United States",
    officialName: "United States of America",
    flag: "🇺🇸",
    region: "Americas",
    category: "Tourist",
    issuedAs: "Stamp",
    processing: "10–15 days after appointment",
    fee: 19310,
    currency: "INR",
    popular: true,
  },
  {
    slug: "qatar",
    country: "Qatar",
    officialName: "State of Qatar",
    flag: "🇶🇦",
    region: "Middle East",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "3–4 working days",
    fee: 5590,
    currency: "INR",
    popular: true,
  },
  {
    slug: "azerbaijan",
    country: "Azerbaijan",
    officialName: "Republic of Azerbaijan",
    flag: "🇦🇿",
    region: "Asia",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "5 working days",
    fee: 3400,
    currency: "INR",
    popular: true,
  },
  {
    slug: "china",
    country: "China",
    officialName: "People's Republic of China",
    flag: "🇨🇳",
    region: "Asia",
    category: "Business",
    issuedAs: "Stamp",
    processing: "7–8 working days",
    fee: 6280,
    currency: "INR",
  },
  {
    slug: "georgia",
    country: "Georgia",
    officialName: "Georgia",
    flag: "🇬🇪",
    region: "Asia",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "5 working days",
    fee: 4290,
    currency: "INR",
  },
  {
    slug: "laos",
    country: "Laos",
    officialName: "Lao People's Democratic Republic",
    flag: "🇱🇦",
    region: "Asia",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "5–7 working days",
    fee: 6090,
    currency: "INR",
  },
  {
    slug: "bangladesh",
    country: "Bangladesh",
    officialName: "People's Republic of Bangladesh",
    flag: "🇧🇩",
    region: "Asia",
    category: "Tourist",
    issuedAs: "Normal",
    processing: "10–15 working days",
    fee: 2590,
    currency: "INR",
  },
  {
    slug: "jordan",
    country: "Jordan",
    officialName: "Hashemite Kingdom of Jordan",
    flag: "🇯🇴",
    region: "Middle East",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "2–4 working days",
    fee: 7590,
    currency: "INR",
  },
  {
    slug: "russia",
    country: "Russia",
    officialName: "Russian Federation",
    flag: "🇷🇺",
    region: "Europe",
    category: "Tourist",
    issuedAs: "Stamp",
    processing: "10–15 working days",
    fee: 14590,
    currency: "INR",
  },
  {
    slug: "switzerland",
    country: "Switzerland",
    officialName: "Swiss Confederation",
    flag: "🇨🇭",
    region: "Europe",
    category: "Business",
    issuedAs: "Stamp",
    processing: "15 working days",
    fee: 2987.51,
    currency: "EUR",
  },
  {
    slug: "egypt",
    country: "Egypt",
    officialName: "Arab Republic of Egypt",
    flag: "🇪🇬",
    region: "Africa",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "6–7 working days",
    fee: 6568,
    currency: "INR",
  },
  {
    slug: "kenya",
    country: "Kenya",
    officialName: "Republic of Kenya",
    flag: "🇰🇪",
    region: "Africa",
    category: "Tourist",
    issuedAs: "e-Visa",
    processing: "4–5 working days",
    fee: 4250,
    currency: "INR",
  },
];

export const regions: ("Popular" | Region)[] = [
  "Popular",
  "Middle East",
  "Asia",
  "Europe",
  "Africa",
  "Americas",
];

export const formatFee = (d: Pick<Destination, "fee" | "currency">) =>
  d.currency === "EUR"
    ? `€${d.fee.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
    : `₹${d.fee.toLocaleString("en-IN")}`;

/** Machine-readable zone, laid out the way it's printed on a data page. */
export const mrzLine = (d: Destination) => {
  const pad = (s: string, n: number) =>
    s.toUpperCase().replace(/[^A-Z0-9]/g, "<").slice(0, n).padEnd(n, "<");
  return `V<IND${pad(d.slug, 12)}${pad(d.category, 9)}${pad(
    d.issuedAs,
    8,
  )}${pad(d.region, 12)}`;
};
