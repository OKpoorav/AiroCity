/** Single source of truth for anything that ends up in metadata or schema. */
export const site = {
  name: "Airocity Visas",
  legalName: "Airocity Holidays Pvt Ltd",
  tagline: "Your visa partner",
  /** Set NEXT_PUBLIC_SITE_URL in the host environment before launch. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.airocity.in",
  logo: "/brand/airocity-logo.png",
  phone: "+91-9084597345",
  altPhone: "+91-11-42595959",
  whatsapp: "+91-9821811221",
  email: "info@airocity.in",
  founded: "2009",
  address: {
    street: "402, 4th Floor, Rohit House, 3 Tolstoy Marg, Connaught Place",
    city: "New Delhi",
    region: "Delhi",
    postalCode: "110001",
    country: "IN",
  },
  branches: ["Mumbai", "Chennai", "Guwahati"],
  openingHours: "Mo-Sa 11:00-18:00",
  social: [
    "https://www.facebook.com/airocityholidayspvtltd",
    "https://www.instagram.com/airocity_visas/",
    "https://www.linkedin.com/in/airocityholidays/",
    "https://www.youtube.com/@airocity_visas",
    "https://x.com/airocity_visas",
  ],
} as const;
