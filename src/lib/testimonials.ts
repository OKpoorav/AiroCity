/**
 * PLACEHOLDER CONTENT — replace before this page goes live.
 *
 * Every entry below needs a real filmed clip, the speaker's real name and
 * agency, and their written consent to use both. `videoUrl` is empty until the
 * footage exists; the card falls back to a poster with a "clip coming" state
 * rather than inventing a quote in a customer's mouth.
 *
 * Drop MP4s in /public/testimonials/ and fill in videoUrl + poster.
 */

export type Testimonial = {
  id: string;
  /** Speaker's name. */
  name: string;
  /** Their role at the agency. */
  role: string;
  /** Agency or company name. */
  company: string;
  city: string;
  /** One line pulled from the clip, shown under the poster. */
  pullQuote: string;
  /** Path to the MP4. Empty until the real clip is supplied. */
  videoUrl: string;
  /** Path to the poster frame. Empty falls back to a brand tile. */
  poster: string;
  /** Runtime, shown on the poster. */
  duration: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Partner name",
    role: "Director",
    company: "Agency name",
    city: "New Delhi",
    pullQuote:
      "We file forty files a week through the partner desk and stopped chasing appointment slots ourselves.",
    videoUrl: "",
    poster: "",
    duration: "1:12",
  },
  {
    id: "t2",
    name: "Partner name",
    role: "Operations head",
    company: "Agency name",
    city: "Mumbai",
    pullQuote:
      "Document scrutiny happens before submission, so refusals on paperwork stopped being our problem.",
    videoUrl: "",
    poster: "",
    duration: "0:54",
  },
  {
    id: "t3",
    name: "Partner name",
    role: "Founder",
    company: "Agency name",
    city: "Chennai",
    pullQuote:
      "Net rates and one dedicated desk. My team quotes a client in minutes instead of hours.",
    videoUrl: "",
    poster: "",
    duration: "1:38",
  },
  {
    id: "t4",
    name: "Corporate client",
    role: "Travel manager",
    company: "Company name",
    city: "Gurugram",
    pullQuote:
      "Business visas for a rotating engineering team, tracked in one place across four consulates.",
    videoUrl: "",
    poster: "",
    duration: "1:05",
  },
];
