"use client";

import { motion } from "motion/react";
import { easeReveal } from "@/lib/motion";

type SectionHeadingProps = {
  label: string;
  title: string;
  blurb?: string;
  tone?: "ink" | "paper";
  className?: string;
};

export function SectionHeading({
  label,
  title,
  blurb,
  tone = "ink",
  className = "",
}: SectionHeadingProps) {
  const onPaper = tone === "paper";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: easeReveal }}
      className={`max-w-[46rem] ${className}`}
    >
      <div
        className={`field-label flex items-center gap-3 ${
          onPaper ? "text-paper/60" : "text-ink-50"
        }`}
      >
        <span
          className={`h-px w-8 ${onPaper ? "bg-paper/30" : "bg-rule"}`}
        />
        {label}
      </div>
      <h2
        className={`display tt-lg mt-4 text-[clamp(1.9rem,4.4vw,3rem)] ${
          onPaper ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {blurb ? (
        <p
          className={`mt-4 max-w-[38rem] text-[1.02rem] leading-relaxed ${
            onPaper ? "text-paper/70" : "text-ink-70"
          }`}
        >
          {blurb}
        </p>
      ) : null}
    </motion.div>
  );
}
