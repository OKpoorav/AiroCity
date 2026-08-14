import { destinations } from "@/lib/destinations";
import { DestinationSearch } from "./destination-search";

const footerNav = [
  {
    title: "Destinations",
    links: destinations.slice(0, 6).map((d) => d.country),
  },
  {
    title: "Services",
    links: [
      "Visa application processing",
      "Document scrutiny",
      "Appointment booking",
      "Meet and assist",
      "Travel insurance",
    ],
  },
  {
    title: "Offices",
    links: ["New Delhi", "Mumbai", "Chennai", "Guwahati"],
  },
  {
    title: "Company",
    links: ["About Airocity", "Contact", "Terms", "Privacy"],
  },
];

export function Closing() {
  return (
    <div className="guilloche-dark bg-ink text-paper">
      <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
          <div>
            <h2 className="display-wide tt-xl text-[clamp(3rem,9vw,6rem)] text-paper">
              Where to?
            </h2>
            <p className="mt-5 max-w-[30rem] text-[1.05rem] leading-relaxed text-paper/70">
              Pick a destination to see the visa category, the fee we quote and
              the processing time the consulate works to.
            </p>
          </div>
          <div className="lg:pb-3">
            <DestinationSearch id="search-footer" tone="paper" />
          </div>
        </div>
      </section>

      <footer id="track" className="border-t border-paper/15">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
            <div>
              <div className="display-wide tt-sm text-[1.5rem] text-paper">
                Airocity
              </div>
              <p className="mt-3 max-w-[19rem] text-[0.9rem] leading-relaxed text-paper/60">
                Visa consultancy for travellers from India. Head office at 402,
                4th Floor, Rohit House, 3 Tolstoy Marg, Connaught Place, New
                Delhi 110001.
              </p>
              <a
                href="tel:+919084597345"
                className="focus-ring press mrz mt-5 inline-block rounded-full border border-paper/25 px-4 py-2 text-paper/80 transition-[transform,border-color] hover:border-paper/60"
              >
                +91 90845 97345 · 24×7
              </a>
              <p className="mrz mt-3 text-paper/50">
                info@airocity.in · Mon–Sat 11:00–18:00
              </p>
            </div>

            {footerNav.map((col) => (
              <nav key={col.title}>
                <h3 className="field-label text-paper/45">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="focus-ring rounded-sm text-[0.9rem] text-paper/75 transition-colors hover:text-paper"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mrz mt-12 flex flex-col gap-2 border-t border-paper/15 pt-5 text-paper/45 sm:flex-row sm:items-center sm:justify-between">
            <span>
              AIROCITY&lt;&lt;VISA&lt;&lt;CONSULTANTS&lt;&lt;NEW&lt;&lt;DELHI
            </span>
            <span>
              Fees and processing times as published · Confirm with our team
              before you pay
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
