"use client";

import { motion } from "motion/react";
import { ArrowRight, Building2, LogIn, User } from "lucide-react";
import { easeReveal } from "@/lib/motion";

/**
 * The page serves two people. Rather than leaving them to work out which
 * prices and which buttons are theirs, the fork is stated once, here, and
 * every downstream CTA follows the same two routes.
 */
export function AudienceSplit() {
  return (
    <section
      aria-label="Choose how you file"
      className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-20"
    >
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        {/* Primary route: the agency desk. */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.55, ease: easeReveal }}
          className="rounded-2xl border border-stamp/25 bg-paper p-6 shadow-[0_24px_60px_-46px_rgba(232,48,48,0.55)] sm:p-8"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-stamp/10 text-stamp">
            <Building2 size={20} aria-hidden />
          </span>
          <h2 className="display tt-md mt-5 text-[1.7rem] text-ink">
            For travel agents
          </h2>
          <p className="mt-3 max-w-[30rem] text-[0.98rem] leading-relaxed text-ink-70">
            Sign in for your net rates, file for a whole group in one go, and
            track every application from one place. Your account manager picks
            up the phone at any hour.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="/b2b-login"
              className="focus-ring press-lift inline-flex items-center gap-2 rounded-full bg-stamp px-5 py-3 text-[0.92rem] font-semibold text-white"
            >
              <LogIn size={16} aria-hidden />
              Login for B2B
            </a>
            <a
              href="/enquire?type=partner"
              className="focus-ring press group/link inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-[0.92rem] font-semibold text-brand hover:text-ink"
            >
              Request an account
              <ArrowRight
                size={15}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover/link:translate-x-0.5"
              />
            </a>
          </div>
        </motion.div>

        {/* Secondary route: one traveller, one file. */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.55, delay: 0.08, ease: easeReveal }}
          className="rounded-2xl border border-rule bg-paper p-6 sm:p-8"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand">
            <User size={20} aria-hidden />
          </span>
          <h2 className="display tt-md mt-5 text-[1.7rem] text-ink">
            Filing for yourself
          </h2>
          <p className="mt-3 max-w-[30rem] text-[0.98rem] leading-relaxed text-ink-70">
            Search a destination for the fee and the processing time, then send
            us the trip. The same team that handles agency files handles yours —
            documents checked before submission, appointment booked for you.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="/enquire"
              className="focus-ring press-lift group/link inline-flex items-center gap-2 rounded-full border border-brand/30 px-5 py-3 text-[0.92rem] font-semibold text-brand"
            >
              Send an enquiry
              <ArrowRight
                size={15}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover/link:translate-x-0.5"
              />
            </a>
            <a
              href="#destinations"
              className="focus-ring press inline-flex items-center rounded-full px-3 py-3 text-[0.92rem] font-semibold text-ink-70 hover:text-ink"
            >
              Browse destinations
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
