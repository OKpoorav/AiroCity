"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { destinations, regions } from "@/lib/destinations";
import { springUI } from "@/lib/motion";
import { SectionHeading } from "./section-heading";
import { VisaSticker } from "./visa-sticker";

export function DestinationGrid() {
  const [region, setRegion] = useState<(typeof regions)[number]>("Popular");

  const shown =
    region === "Popular"
      ? destinations.filter((d) => d.popular)
      : destinations.filter((d) => d.region === region);

  return (
    <section
      id="destinations"
      className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28"
    >
      <SectionHeading
        label="Destinations"
        title="Every route, priced and dated up front."
        blurb="Retail fees shown. Sign in to the partner account and each card reprices to your agency net rate. Confirm the quote with our team before you pay."
      />

      {/* The selection is one object moving between tabs, not six that blink. */}
      <div className="mt-10 flex flex-wrap gap-2">
        {regions.map((r) => {
          const selected = region === r;
          return (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              aria-pressed={selected}
              className={`focus-ring press field-label relative rounded-full border px-4 py-2.5 transition-colors ${
                selected
                  ? "border-brand text-white"
                  : "border-rule text-ink-70 hover:border-brand/45 hover:text-ink"
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId="region-pill"
                  transition={springUI}
                  className="absolute inset-0 rounded-full bg-brand"
                />
              ) : null}
              <span className="relative">{r}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((d) => (
          <VisaSticker key={d.slug} destination={d} />
        ))}
      </div>

      <a
        href="#destinations"
        className="focus-ring press-lift mt-8 inline-flex items-center gap-2 rounded-full border border-brand/30 px-5 py-3 text-[0.95rem] font-medium text-ink transition-[transform,border-color] hover:border-brand"
      >
        See all destinations
        <ArrowUpRight size={17} />
      </a>
    </section>
  );
}
