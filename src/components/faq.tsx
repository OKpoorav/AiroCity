"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { springUI } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

const faqs = [
  {
    q: "How does an agency open a B2B account?",
    a: "Call +91 90845 97345 or send an enquiry with your agency details. Once the account is open, signing in reprices every route on this site to your net rate and unlocks bulk filing.",
  },
  {
    q: "Can we file for a whole group at once?",
    a: "Yes. Upload the group as one batch — families, crews, conference delegations — and track every traveller in it from a single view.",
  },
  {
    q: "How long will my visa take?",
    a: "It depends on the destination. Each card on this page shows the processing time we publish for that route — for example, 2–3 working days for a UAE tourist e-Visa and 30 working days for a UK tourist visa. The consulate sets the timeline; we tell you what it is before you start.",
  },
  {
    q: "Is the fee shown the full amount?",
    a: "The fee against each destination is what we quote for that visa category. Confirm it with our team before you pay — consulate charges change, and the quote is refreshed when they do.",
  },
  {
    q: "Do you book the consulate appointment?",
    a: "Yes. Appointment booking at the consulate or VFS centre is part of the service, and a member of our team meets and assists you at the centre on the day.",
  },
  {
    q: "Can I see where my application has reached?",
    a: "Yes. Documents are uploaded online and the application's status is visible from your account, with phone support available 24×7 on +91 90845 97345.",
  },
  {
    q: "Do you arrange travel insurance?",
    a: "We offer travel insurance consultation alongside the visa, so the cover matches what the consulate asks for.",
  },
  {
    q: "Where are your offices?",
    a: "The head office is at Rohit House, 3 Tolstoy Marg, Connaught Place, New Delhi, with branch offices in Mumbai, Chennai and Guwahati. Office hours are Monday to Saturday, 11:00 to 18:00.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 lg:pb-28"
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading label="Questions" title="Answered plainly." />

        <div className="border-t border-rule">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-rule">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="focus-ring flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-100 active:text-ink-50"
                  >
                    <span className="text-[1.05rem] font-medium text-ink">
                      {f.q}
                    </span>
                    <Plus
                      size={18}
                      aria-hidden
                      className={`mt-1 shrink-0 text-ink-50 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={springUI}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[38rem] pb-6 text-[0.98rem] leading-relaxed text-ink-70">
                        {f.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
