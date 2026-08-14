"use client";

import { motion } from "motion/react";
import { easeReveal } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

/* Partner terms. The service list itself is what airocity.in publishes. */
const partnerTerms = [
  {
    title: "Net rates for agencies",
    body: "Sign in and every route on this site reprices to your partner rate. Quote your client without calling us first.",
  },
  {
    title: "Bulk filing in one submission",
    body: "Upload a group in one go — families, crews, conference delegations — and track them as a single batch.",
  },
  {
    title: "One named desk",
    body: "The same visa officer handles your agency's files, on WhatsApp and phone, with support answering 24×7.",
  },
  {
    title: "Document verification and scrutiny",
    body: "Every file is checked against that consulate's requirements before it is submitted, not after it is refused.",
  },
  {
    title: "Appointments and meet-and-assist",
    body: "We book the consulate or VFS slot and a team member is at the centre on the day of submission.",
  },
  {
    title: "Status your client can see",
    body: "Online upload and status tracking, so your customer stops calling you for updates.",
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
    <section id="b2b" className="bg-paper">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              label="For travel agents"
              title="What the partner login gets you."
              blurb="Airocity has worked with embassies and high commissions for over fifteen years, from offices in Delhi, Mumbai, Chennai and Guwahati."
            />

            <dl className="mt-10 divide-y divide-rule border-y border-rule">
              {partnerTerms.map((s) => (
                <div
                  key={s.title}
                  className="grid gap-1 py-5 sm:grid-cols-[15rem_1fr] sm:gap-6"
                >
                  <dt className="text-[0.98rem] font-semibold text-ink">
                    {s.title}
                  </dt>
                  <dd className="text-[0.95rem] leading-relaxed text-ink-70">
                    {s.body}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/b2b-login"
                className="focus-ring press-lift rounded-full bg-stamp px-6 py-3.5 text-[0.95rem] font-semibold text-white"
              >
                Login for B2B
              </a>
              <a
                href="/enquire"
                className="focus-ring press-lift rounded-full border border-brand/30 px-6 py-3.5 text-[0.95rem] font-semibold text-brand"
              >
                Request partner rates
              </a>
            </div>
          </div>

          {/* What the agent sees after signing in. */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: easeReveal }}
            className="relative mx-auto w-full max-w-[24rem] rounded-sticker border border-rule bg-card shadow-[0_24px_60px_-36px_rgba(29,42,51,0.5)]"
          >
            <div className="flex items-center justify-between border-b border-rule px-5 py-3">
              <span className="field-label text-ink-50">Partner dashboard</span>
              <span className="field-label text-ink-50">Sample</span>
            </div>

            <dl className="px-5 py-5">
              <div className="flex items-baseline justify-between gap-4 py-2">
                <dt className="field-label text-ink-50">Agency</dt>
                <dd className="font-mono text-[0.85rem] text-ink">
                  Partner account
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2">
                <dt className="field-label text-ink-50">Destination</dt>
                <dd className="font-mono text-[0.85rem] text-ink">
                  United Arab Emirates
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2">
                <dt className="field-label text-ink-50">Batch</dt>
                <dd className="font-mono text-[0.85rem] text-ink">
                  6 travellers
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
                  <li key={stage} className="flex items-center gap-3 py-2.5">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        done ? "bg-brand" : active ? "bg-stamp" : "bg-rule"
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
                          ? "text-brand"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
