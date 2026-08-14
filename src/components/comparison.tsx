import { SectionHeading } from "./section-heading";

const columns = ["Through Airocity", "Filing it yourself"];

/* Left column = services airocity.in lists. Right column = what the
   applicant is left doing without them. No claims about other agents. */
const rows: { label: string; cells: [string, string] }[] = [
  {
    label: "Checking the documents",
    cells: [
      "Our team scrutinises the file against that consulate's requirements before submission.",
      "You compare your papers to a checklist and hope nothing is missing.",
    ],
  },
  {
    label: "Getting an appointment",
    cells: [
      "We book the consulate or VFS slot and confirm the date with you.",
      "You watch the portal for an opening yourself.",
    ],
  },
  {
    label: "The day of submission",
    cells: [
      "Meet and assist at the VFS centre or consulate.",
      "You go alone and sort out anything raised at the counter.",
    ],
  },
  {
    label: "Knowing where it stands",
    cells: [
      "Online status tracking, plus 24×7 phone support.",
      "Whatever the portal shows, when it shows it.",
    ],
  },
  {
    label: "Insurance the consulate asks for",
    cells: [
      "Travel insurance consultation alongside the application.",
      "A separate purchase you arrange yourself.",
    ],
  },
];

export function Comparison() {
  return (
    <section id="agents" className="bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          label="Same visa, two routes"
          title="The difference is who walks it in."
        />

        {/* Desktop: one grid, hairlines only */}
        <div className="mt-10 hidden border-t border-rule lg:block">
          <div className="grid grid-cols-[15rem_repeat(2,1fr)] gap-x-10 border-b border-rule py-4">
            <span className="field-label text-ink-50">Step</span>
            {columns.map((c, i) => (
              <span
                key={c}
                className={`field-label ${i === 0 ? "text-stamp" : "text-ink-50"}`}
              >
                {c}
              </span>
            ))}
          </div>
          {rows.map((r) => (
            <div
              key={r.label}
              className="grid grid-cols-[15rem_repeat(2,1fr)] items-baseline gap-x-10 border-b border-rule py-5"
            >
              <span className="text-[0.95rem] font-medium text-ink">
                {r.label}
              </span>
              {r.cells.map((cell, i) => (
                <span
                  key={columns[i]}
                  className={`text-[0.93rem] leading-relaxed ${
                    i === 0 ? "text-ink" : "text-ink-50"
                  }`}
                >
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile: one card per step */}
        <div className="mt-10 space-y-4 lg:hidden">
          {rows.map((r) => (
            <div
              key={r.label}
              className="rounded-sticker border border-rule bg-card p-4"
            >
              <div className="field-label text-ink-50">{r.label}</div>
              <ul className="mt-3 space-y-2.5">
                {r.cells.map((cell, i) => (
                  <li
                    key={columns[i]}
                    className="grid grid-cols-[6.5rem_1fr] gap-3"
                  >
                    <span
                      className={`meta pt-0.5 ${
                        i === 0 ? "text-stamp" : "text-ink-50"
                      }`}
                    >
                      {columns[i]}
                    </span>
                    <span
                      className={`text-[0.9rem] leading-snug ${
                        i === 0 ? "text-ink" : "text-ink-50"
                      }`}
                    >
                      {cell}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
