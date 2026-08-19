"use client";

import { motion } from "motion/react";
import { LogIn, MessageSquare } from "lucide-react";
import { easeReveal } from "@/lib/motion";
import { DestinationSearch } from "./destination-search";
import { HeroVideo } from "./hero-video";

export function Hero() {
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6, ease: easeReveal },
  });

  return (
    <section id="top" className="relative z-30">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 pt-10 pb-12 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12 lg:pt-16 lg:pb-16">
        <div className="max-w-[41rem]">
          <motion.p
            {...rise(0.05)}
            className="field-label inline-flex items-center gap-2 rounded-full border border-stamp/30 px-3 py-1.5 text-stamp"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-stamp" />
            Preferred partner since 2009
          </motion.p>

          <h1 className="mt-6">
            <motion.span
              {...rise(0.12)}
              className="display tt-xl block text-balance text-[clamp(2.1rem,4.9vw,3.45rem)] text-ink"
            >
              Fifteen years filing visas
            </motion.span>
            <motion.span
              {...rise(0.2)}
              className="display tt-xl block text-balance text-[clamp(2.1rem,4.9vw,3.45rem)] text-ink"
            >
              for <span className="display-wide text-stamp">travel agents</span>.
            </motion.span>
          </h1>

          <motion.p
            {...rise(0.36)}
            className="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-ink-70"
          >
            Travel agencies and corporates file through Airocity: document
            scrutiny before submission, consulate appointments booked, meet and
            assist at VFS, and one desk that answers 24×7.
          </motion.p>

          <motion.div
            {...rise(0.42)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="/b2b-login"
              className="focus-ring press-lift inline-flex items-center gap-2 rounded-full bg-stamp px-6 py-3.5 text-[0.95rem] font-semibold text-white"
            >
              <LogIn size={17} aria-hidden />
              Login for B2B
            </a>
            <a
              href="/enquire"
              className="focus-ring press-lift inline-flex items-center gap-2 rounded-full border border-brand/30 px-6 py-3.5 text-[0.95rem] font-semibold text-brand"
            >
              <MessageSquare size={17} aria-hidden />
              Enquire
            </a>
          </motion.div>

          <motion.div {...rise(0.5)} className="mt-9">
            <DestinationSearch />
          </motion.div>

        </div>

        {/* The clip does the explaining the copy can't: what a partner
            actually sees. Pressing it opens the film full size. */}
        <div className="brand-glow relative isolate mx-auto w-full max-w-[26rem] lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, y: 26, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.3, duration: 0.75, ease: easeReveal }}
            className="relative"
          >
            <div
              aria-hidden
              className="absolute -top-6 right-6 left-6 h-44 origin-bottom rotate-[3.5deg] rounded-sticker border border-rule bg-card shadow-[0_10px_24px_-20px_rgba(29,42,51,0.6)]"
            />
            <div
              aria-hidden
              className="absolute -top-3 right-3 left-3 h-44 origin-bottom rotate-[-2deg] rounded-sticker border border-rule bg-card shadow-[0_10px_24px_-20px_rgba(29,42,51,0.6)]"
            />
            {/* No drag here: the whole face of the card is the play
                control, and a grab gesture would fight the press. */}
            <div className="relative">
              <HeroVideo />
            </div>
          </motion.div>

          <motion.p {...rise(1.35)} className="meta mt-4 text-ink-50">
            The partner dashboard. Net rates appear once you sign in.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
