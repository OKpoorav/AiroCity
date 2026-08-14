/**
 * PLACEHOLDER CONTENT — confirm every field before this page goes live.
 *
 * The trade fairs named below are real industry events, but Airocity's
 * attendance, dates, hall and stand numbers here are placeholders. Replace
 * them with the confirmed booking for each show, and drop the event artwork
 * in /public/events/.
 */

export type TradeEvent = {
  id: string;
  /** Event name as the organiser writes it. */
  name: string;
  /** Short descriptor shown under the name. */
  edition: string;
  city: string;
  venue: string;
  /** Display string, e.g. "18–20 Feb 2027". */
  dates: string;
  /** ISO date of the first day — used to sort and to mark past events. */
  startsOn: string;
  hall: string;
  booth: string;
  /** Path to the event artwork. Empty falls back to a brand tile. */
  image: string;
};

export const tradeEvents: TradeEvent[] = [
  {
    id: "satte",
    name: "SATTE",
    edition: "South Asia's Travel & Tourism Exchange",
    city: "Greater Noida",
    venue: "India Expo Centre",
    dates: "Dates to be confirmed",
    startsOn: "2027-02-17",
    hall: "Hall 0",
    booth: "Stand TBC",
    image: "",
  },
  {
    id: "otm",
    name: "OTM Mumbai",
    edition: "Outbound Travel Market",
    city: "Mumbai",
    venue: "Jio World Convention Centre",
    dates: "Dates to be confirmed",
    startsOn: "2027-01-28",
    hall: "Hall 1",
    booth: "Stand TBC",
    image: "",
  },
  {
    id: "ttf",
    name: "TTF",
    edition: "Travel & Tourism Fair",
    city: "Kolkata",
    venue: "Biswa Bangla Mela Prangan",
    dates: "Dates to be confirmed",
    startsOn: "2026-07-10",
    hall: "Hall 2",
    booth: "Stand TBC",
    image: "",
  },
  {
    id: "itb-india",
    name: "ITB India",
    edition: "Travel trade show and convention",
    city: "Mumbai",
    venue: "Jio World Convention Centre",
    dates: "Dates to be confirmed",
    startsOn: "2027-04-14",
    hall: "Hall 3",
    booth: "Stand TBC",
    image: "",
  },
];
