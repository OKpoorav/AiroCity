"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/faqs";
import { springUI } from "@/lib/motion";
import { SectionHeading } from "./section-heading";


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
