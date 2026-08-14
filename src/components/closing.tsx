import { destinations } from "@/lib/destinations";
import { DestinationSearch } from "./destination-search";
import { Logo } from "./logo";

const footerNav = [
  {
    title: "Destinations",
    links: destinations.slice(0, 6).map((d) => d.country),
  },
  {
    title: "For agents",
    links: ["B2B login", "Request net rates", "Bulk filing", "Partner support"],
  },
  {
    title: "Services",
    links: [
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
];

export function Closing() {
  return (
    <div className="bg-deep text-white">
      <section
        id="enquire"
        className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
          <div>
            <h2 className="display-wide tt-xl text-[clamp(2.8rem,8vw,5.4rem)] text-white">
              Where to?
            </h2>
            <p className="mt-5 max-w-[30rem] text-[1.05rem] leading-relaxed text-white/70">
              Pick a destination to see the visa category, the fee we quote and
              the processing time the consulate works to. Partners see their net
              rate after signing in.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#b2b-login"
                className="focus-ring press-lift rounded-full bg-stamp px-6 py-3.5 text-[0.95rem] font-semibold text-white"
              >
                Login for B2B
              </a>
              <a
                href="tel:+919084597345"
                className="focus-ring press-lift rounded-full border border-white/25 px-6 py-3.5 text-[0.95rem] font-semibold text-white"
              >
                Talk to the partner desk
              </a>
            </div>
          </div>
          <div className="lg:pb-3">
            <DestinationSearch id="search-footer" tone="paper" />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/15">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
            <div>
              <span className="inline-block rounded-lg bg-white px-3 py-2">
                <Logo width={150} className="h-auto w-[150px]" />
              </span>
              <p className="mt-4 max-w-[19rem] text-[0.9rem] leading-relaxed text-white/60">
                Visa filing for travel agents, corporates and their travellers.
                Head office at 402, 4th Floor, Rohit House, 3 Tolstoy Marg,
                Connaught Place, New Delhi 110001.
              </p>
              <a
                href="tel:+919084597345"
                className="focus-ring press meta mt-5 inline-block rounded-full border border-white/25 px-4 py-2 text-white/80 transition-[transform,border-color] hover:border-white/60"
              >
                +91 90845 97345 · 24×7
              </a>
              <p className="meta mt-3 text-white/50">
                info@airocity.in · Mon–Sat 11:00–18:00
              </p>
            </div>

            {footerNav.map((col) => (
              <nav key={col.title}>
                <h3 className="field-label text-white/45">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="focus-ring rounded-sm text-[0.9rem] text-white/75 transition-colors hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="meta mt-12 flex flex-col gap-2 border-t border-white/15 pt-5 text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <span>Airocity Visas · Your visa partner</span>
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
