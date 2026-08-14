import { destinations } from "@/lib/destinations";

/** Published processing times, scrolling. No invented approvals. */
export function ProcessingTicker() {
  const row = [...destinations, ...destinations];

  return (
    <section
      aria-label="Published processing times by destination"
      className="relative overflow-hidden border-y border-rule bg-card/60 py-3"
    >
      <div className="marquee-track relative flex w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {row.map((d, i) => (
              <span
                key={`${copy}-${d.slug}-${i}`}
                className="mrz flex shrink-0 items-center gap-2.5 text-ink-70"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-granted" />
                {d.flag} {d.country} · {d.category} {d.issuedAs} ·{" "}
                {d.processing}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
