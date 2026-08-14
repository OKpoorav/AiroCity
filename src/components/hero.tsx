"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { LogIn, MessageSquare } from "lucide-react";
import { destinations } from "@/lib/destinations";
import { easeReveal, springDrag, springUI } from "@/lib/motion";
import { DestinationSearch } from "./destination-search";
import { StampMark } from "./stamp-mark";
import { VisaSticker } from "./visa-sticker";

const front = destinations.find((d) => d.slug === "uae")!;

/* Every figure below is published on airocity.in. */
const proof = [
  "15+ years working with embassies and high commissions",
  "150,000+ customers served",
  "24×7 partner support",
];

export function Hero() {
  const [canDrag, setCanDrag] = useState(false);

  // Touch belongs to the scroller here; only a precise pointer gets to grab.
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setCanDrag(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6, ease: easeReveal },
  });

  return (
    <section id="top" className="relative z-30">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12 lg:pt-16 lg:pb-24">
        <div className="max-w-[41rem]">
          <motion.p
            {...rise(0.05)}
            className="field-label inline-flex items-center gap-2 rounded-full border border-stamp/30 px-3 py-1.5 text-stamp"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-stamp" />
            B2B visa desk for travel agents
          </motion.p>

          <h1 className="mt-6">
            <motion.span
              {...rise(0.12)}
              className="display tt-xl block text-[clamp(2.2rem,5.2vw,3.7rem)] text-ink"
            >
              Preferred partner for
            </motion.span>
            <motion.span
              {...rise(0.2)}
              className="display tt-xl block text-[clamp(2.2rem,5.2vw,3.7rem)] text-ink"
            >
              B2B visa filing.
            </motion.span>
            <motion.span
              {...rise(0.28)}
              className="display-wide tt-xl mt-2 block text-[clamp(2.2rem,5.2vw,3.7rem)] text-stamp"
            >
              Fifteen years of it.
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
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#b2b-login"
              className="focus-ring press-lift inline-flex items-center gap-2 rounded-full bg-stamp px-6 py-3.5 text-[0.95rem] font-semibold text-white"
            >
              <LogIn size={17} aria-hidden />
              Login for B2B
            </a>
            <a
              href="#enquire"
              className="focus-ring press-lift inline-flex items-center gap-2 rounded-full border border-brand/30 px-6 py-3.5 text-[0.95rem] font-semibold text-brand"
            >
              <MessageSquare size={17} aria-hidden />
              Enquire
            </a>
          </motion.div>

          <motion.div {...rise(0.5)} className="mt-8">
            <DestinationSearch />
          </motion.div>

          <motion.ul
            {...rise(0.58)}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {proof.map((item) => (
              <li
                key={item}
                className="field-label flex items-center gap-2 text-ink-70"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* The hero card carries the B2B mark: agents see partner terms, not
            the walk-in price. */}
        <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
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
            {/* Grabbable. It tracks the pointer 1:1, resists further the
                further it's pulled, and springs home carrying the velocity it
                was released at. Pointer-only: on touch, this area scrolls. */}
            <motion.div
              drag={canDrag}
              dragSnapToOrigin
              dragElastic={0.16}
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragTransition={springDrag}
              whileDrag={{ scale: 1.015, cursor: "grabbing" }}
              className={`relative ${canDrag ? "cursor-grab" : ""}`}
            >
              <VisaSticker destination={front} variant="hero" />

              <div className="absolute top-12 right-4 origin-top-right scale-[0.7] sm:top-13 sm:right-6 sm:scale-100">
                <motion.div
                  initial={{ opacity: 0, scale: 2.1, rotate: -34 }}
                  animate={{ opacity: 1, scale: 1, rotate: -11 }}
                  transition={{ ...springUI, delay: 1.05 }}
                  className="origin-center"
                >
                  <StampMark label="B2B partner" sub="Net rates · Bulk filing" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          <motion.p {...rise(1.35)} className="meta mt-4 text-ink-50">
            Retail fee shown. Partner net rates appear once you sign in.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
