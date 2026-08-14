"use client";

import { motion } from "motion/react";
import { easeReveal } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

/* The service list as published on airocity.in — nothing added. */
const services = [
  {
    title: "Document verification and scrutiny",
    body: "Your file is checked against what that consulate expects before anything is submitted.",
  },
  {
    title: "Consulate appointment booking",
    body: "We book the slot at the consulate or VFS centre and confirm the date with you.",
  },
  {
    title: "Meet and assist at VFS and consulates",
    body: "Someone from our team is at the centre with you on the day of submission.",
  },
  {
    title: "Online upload and status tracking",
    body: "Upload documents once and follow the application's progress from your account.",
  },
  {
    title: "Travel insurance consultation",
    body: "Cover that satisfies the consulate's requirement, arranged alongside the visa.",
  },
];

const stages = [
  ["Documents uploaded", "Done"],
  ["Scrutiny by our team", "Done"],
  ["Appointment booked", "Done"],
  ["Submitted at VFS", "In progress"],
  ["Passport returned", "Pending"],
];

export function Services() {
  return (
    <section
      id="promise"
      className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            label="What we handle"
            title="The part between your documents and the stamp."
            blurb="Airocity has worked with embassies and high commissions for over fifteen years, from offices in Delhi, Mumbai, Chennai and Guwahati."
          />

          <dl className="mt-10 divide-y divide-rule border-y border-rule">
            {services.map((s) => (
              <div
                key={s.title}
                className="grid gap-1 py-5 sm:grid-cols-[15rem_1fr] sm:gap-6"
              >
                <dt className="text-[0.98rem] font-medium text-ink">
                  {s.title}
                </dt>
                <dd className="text-[0.95rem] leading-relaxed text-ink-70">
                  {s.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Application tracker — the status view, as a receipt stub */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: easeReveal }}
          className="guilloche relative mx-auto w-full max-w-[24rem] rounded-sticker border border-rule bg-card shadow-[0_24px_60px_-36px_rgba(16,27,45,0.5)]"
        >
          <div className="flex items-center justify-between border-b border-rule px-5 py-3">
            <span className="field-label text-ink-50">Application status</span>
            <span className="field-label text-ink-70">Sample</span>
          </div>

          <dl className="px-5 py-5">
            <div className="flex items-baseline justify-between gap-4 py-2">
              <dt className="field-label text-ink-50">Destination</dt>
              <dd className="font-mono text-[0.85rem] text-ink">
                United Arab Emirates
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-2">
              <dt className="field-label text-ink-50">Category</dt>
              <dd className="font-mono text-[0.85rem] text-ink">
                Tourist · e-Visa
              </dd>
            </div>
          </dl>

          {/* Perforated tear line */}
          <div className="relative">
            <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-rule bg-paper" />
            <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-rule bg-paper" />
            <div className="mx-5 border-t border-dashed border-rule" />
          </div>

          <ol className="px-5 pt-5 pb-6">
            {stages.map(([stage, state], i) => {
              const done = state === "Done";
              const active = state === "In progress";
              return (
                <li
                  key={stage}
                  className="flex items-center gap-3 py-2.5"
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      done
                        ? "bg-granted"
                        : active
                          ? "bg-stamp"
                          : "bg-rule"
                    }`}
                  />
                  <span
                    className={`flex-1 text-[0.92rem] ${
                      state === "Pending" ? "text-ink-50" : "text-ink"
                    }`}
                  >
                    {stage}
                  </span>
                  <span
                    className={`field-label ${
                      done
                        ? "text-granted"
                        : active
                          ? "text-stamp"
                          : "text-ink-50"
                    }`}
                  >
                    {state}
                  </span>
                  <span className="sr-only">step {i + 1}</span>
                </li>
              );
            })}
          </ol>

          <div className="mrz border-t border-rule bg-ink px-5 py-2 text-paper/70">
            AIROCITY&lt;&lt;VISA&lt;&lt;CONSULTANTS&lt;&lt;NEW&lt;&lt;DELHI
          </div>
        </motion.div>
      </div>
    </section>
  );
}
