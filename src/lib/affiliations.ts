/**
 * Logos taken from the client's reference design (Airocity Visa.pdf).
 *
 * PLACEHOLDER ARTWORK — these files were lifted from that PDF, so they are
 * low-resolution greyscale rips. Replace them with originals from each
 * company before launch, and confirm each one has given permission to be
 * listed. Airocity's own mark appeared in the client's row; it is left out
 * here, since a company cannot be its own affiliation.
 */
export type Affiliation = {
  name: string;
  /** Path under /public. */
  logo: string;
  /** Rendered width in px. */
  width: number;
};

export const affiliations: Affiliation[] = [
  { name: "BEST Tours & Forex Pvt. Ltd.", logo: "/affiliations/best.png", width: 108 },
  { name: "Assam Holidays", logo: "/affiliations/assam-holidays.png", width: 142 },
  { name: "Globalwings.in", logo: "/affiliations/globalwings.png", width: 160 },
  { name: "Gokhair", logo: "/affiliations/gokhair.png", width: 76 },
];
