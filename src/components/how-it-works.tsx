"use client";

import { motion } from "motion/react";
import { easeReveal } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

/* A real sequence, so it earns real numbers. */
const steps = [
  {
    n: "01",
    title: "Pick where you're going",
    body: "The visa category, the fee we quote and the consulate's processing time are on the same screen.",
    meta: "You",
  },
  {
    n: "02",
    title: "Upload your documents",
    body: "Passport, photographs and supporting papers, uploaded online in one go.",
    meta: "You",
  },
  {
    n: "03",
    title: "We scrutinise and book",
    body: "Our team checks the file against that consulate's requirements, then books the appointment.",
    meta: "Airocity",
  },
  {
    n: "04",
    title: "We meet you at the centre",
    body: "Meet and assist at VFS or the consulate on submission day, then status updates until the passport is back.",
    meta: "Airocity",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="guilloche-dark bg-ink">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          label="How it works"
          tone="paper"
          title="Four steps. You do two of them."
          blurb="You choose the destination and hand over the documents. Everything after that — scrutiny, appointment, submission, updates — sits with us."
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-sticker border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: i * 0.08,
                duration: 0.55,
                ease: easeReveal,
              }}
              className="flex flex-col bg-ink p-6 lg:p-7"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[1.6rem] leading-none font-medium text-paper/35">
                  {s.n}
                </span>
                <span className="field-label text-granted">{s.meta}</span>
              </div>
              <h3 className="display tt-sm mt-6 text-[1.35rem] text-paper">
                {s.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-paper/65">
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#search"
            className="focus-ring press-lift rounded-full bg-paper px-6 py-3.5 text-[0.95rem] font-medium text-ink"
          >
            Start an application
          </a>
          <span className="mrz text-paper/50">
            Or call +91 90845 97345 — support answers 24×7
          </span>
        </div>
      </div>
    </section>
  );
}
