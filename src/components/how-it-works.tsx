"use client";

import { motion } from "motion/react";
import { easeReveal } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

/* A real sequence, so it earns real numbers. */
const steps = [
  {
    n: "01",
    title: "Sign in and pick the route",
    body: "Your net rate and the consulate's processing time appear together, so you can quote the client on the spot.",
    meta: "Agent",
  },
  {
    n: "02",
    title: "Upload the batch",
    body: "Passports, photographs and supporting papers for one traveller or a whole group, in one submission.",
    meta: "Agent",
  },
  {
    n: "03",
    title: "We scrutinise and book",
    body: "Our team checks every file against that consulate's requirements, then books the appointment.",
    meta: "Airocity",
  },
  {
    n: "04",
    title: "We submit and report back",
    body: "Meet and assist at VFS or the consulate, then status your client can follow until the passport is back.",
    meta: "Airocity",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-deep">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          label="How it works"
          tone="paper"
          title="Four steps. Your agency does two."
          blurb="You quote the client and collect the documents. Everything after that — scrutiny, appointment, submission, updates — sits with us."
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-sticker border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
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
              className="flex flex-col bg-deep p-6 lg:p-7"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[1.6rem] leading-none font-medium text-white/35">
                  {s.n}
                </span>
                <span className="field-label text-stamp">{s.meta}</span>
              </div>
              <h3 className="display tt-sm mt-6 text-[1.35rem] text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/65">
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#b2b-login"
            className="focus-ring press-lift rounded-full bg-white px-6 py-3.5 text-[0.95rem] font-medium text-ink"
          >
            Login for B2B
          </a>
          <span className="meta text-white/50">
            Not a partner yet? Call +91 90845 97345 — support answers 24×7
          </span>
        </div>
      </div>
    </section>
  );
}
