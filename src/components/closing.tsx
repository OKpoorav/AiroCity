import { ArrowRight } from "lucide-react";
import { destinations, formatFee } from "@/lib/destinations";
import { Logo } from "./logo";

/** The five routes the grid marks as most asked for. */
const popular = destinations.filter((d) => d.popular).slice(0, 5);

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
        className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-16">
          <div>
            <h2 className="display-wide tt-xl text-[clamp(2.8rem,8vw,5.4rem)] text-white">
              Where to?
            </h2>
            <p className="mt-5 max-w-[32rem] text-[1.05rem] leading-relaxed text-white/70">
              Every route carries the visa category, the fee we quote and the
              processing time the consulate works to. Partners see their net
              rate after signing in.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/b2b-login"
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

          {/* The routes people ask for most, priced, one press from an
              enquiry — the space the search bar used to occupy now answers
              the question the heading asks. */}
          <div className="rounded-2xl border border-white/15 bg-white/[0.04]">
            <div className="field-label flex items-center justify-between border-b border-white/12 px-5 py-3 text-white/45">
              <span>Most requested</span>
              <span>Fee quoted</span>
            </div>
            <ul>
              {popular.map((d) => (
                <li key={d.slug}>
                  <a
                    href={`/enquire?to=${d.slug}`}
                    className="focus-ring group/row flex items-center gap-3 border-b border-white/10 px-5 py-3 transition-colors duration-100 last:border-0 hover:bg-white/6 active:bg-white/12"
                  >
                    <span className="text-base leading-none">{d.flag}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.95rem] font-medium text-white">
                        {d.country}
                      </span>
                      <span className="meta block text-white/45">
                        {d.category} {d.issuedAs} · {d.processing}
                      </span>
                    </span>
                    <span className="font-mono text-[0.88rem] text-white/85">
                      {formatFee(d)}
                    </span>
                    <ArrowRight
                      size={15}
                      aria-hidden
                      className="shrink-0 text-white/35 transition-transform duration-200 ease-out group-hover/row:translate-x-0.5 group-hover/row:text-white/70"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#destinations"
              className="focus-ring block border-t border-white/12 px-5 py-3 text-center text-[0.85rem] text-white/60 transition-colors duration-100 hover:bg-white/6 hover:text-white active:bg-white/12"
            >
              See all {destinations.length} destinations
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/15">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
            <div className="col-span-2 lg:col-span-1">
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
                className="focus-ring press meta mt-5 inline-block rounded-full border border-white/25 px-4 py-2.5 text-white/80 transition-[transform,border-color] hover:border-white/60"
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
