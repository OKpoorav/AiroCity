/**
 * The hero clip.
 *
 * No file has been supplied yet, so both sources are null and the play
 * control opens a lightbox that says so. Set exactly one:
 *   - `src`      an MP4 in /public, e.g. "/video/partner-tour.mp4"
 *   - `embedUrl` a YouTube/Vimeo *embed* URL, e.g.
 *                "https://www.youtube.com/embed/XXXXXXXXXXX"
 * Nothing else needs to change.
 */
export const heroVideo = {
  src: null as string | null,
  embedUrl: null as string | null,
  /** Optional still shown behind the play control once supplied. */
  poster: null as string | null,
  duration: "1:12",
  title: "How agencies file with Airocity",
};

/**
 * The still is a drawing of the partner dashboard, not a screenshot of a live
 * account: the traveller column is deliberately anonymous. Swap it for a real
 * export from the platform when one is cleared for publication.
 */
export const dashboardStill = {
  agency: "Partner account",
  destination: "United Arab Emirates",
  travellers: "40 travellers",
  submitted: "3rd May",
  nav: ["Home", "Orders", "Visa tracker", "Visa information"],
  activeNav: "Visa tracker",
  tabs: ["Application", "Questionnaire", "Documents"],
  rows: [
    { name: "Traveller 01", status: "Visa approved", state: "done" },
    { name: "Traveller 02", status: "Visa approved", state: "done" },
    { name: "Traveller 03", status: "At the consulate", state: "live" },
    { name: "Traveller 04", status: "Visa approved", state: "done" },
    { name: "Traveller 05", status: "Verdict awaited", state: "wait" },
    { name: "Traveller 06", status: "Submitting", state: "live" },
    { name: "Traveller 07", status: "Visa approved", state: "done" },
  ],
} as const;
