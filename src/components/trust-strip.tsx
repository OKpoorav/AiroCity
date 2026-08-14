"use client";

import { motion } from "motion/react";
import { easeReveal } from "@/lib/motion";
import { site } from "@/lib/site";

/**
 * Figures published on airocity.in, stated plainly. Deliberately worded as
 * experience rather than affiliation — Airocity files at embassies and visa
 * centres, it isn't appointed by them, and the copy must not imply otherwise.
 */
const stats = [
  { value: "15+", label: "Years", detail: "Visa processing experience" },
  { value: "150,000+", label: "Customers", detail: "Served since 2009" },
  { value: "24×7", label: "Support", detail: "Partner desk on call" },
  {
    value: "4",
    label: "Offices",
    detail: `Delhi · ${site.branches.join(" · ")}`,
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Airocity at a glance" className="relative z-10 pb-14 lg:pb-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule lg:grid-cols-4">
          {stats.map((s, i) => (
            // They read left to right, so they arrive left to right.
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: easeReveal }}
              className="bg-paper px-5 py-6 sm:px-6 sm:py-7"
            >
              <dt className="field-label text-ink-50">{s.label}</dt>
              <dd>
                <span className="display tt-md mt-2 block text-[clamp(1.7rem,3.4vw,2.3rem)] text-ink">
                  {s.value}
                </span>
                <span className="mt-1.5 block text-[0.86rem] leading-snug text-ink-70">
                  {s.detail}
                </span>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
