"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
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
  "24×7 call support",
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
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pt-16 lg:pb-24">
        <div className="max-w-[36rem]">
          <motion.p {...rise(0.05)} className="field-label text-ink-50">
            Tourist · Business · Since 2009 · Connaught Place, Delhi
          </motion.p>

          <h1 className="mt-5">
            <motion.span
              {...rise(0.12)}
              className="display tt-xl block text-[clamp(2.6rem,7vw,4.6rem)] text-ink"
            >
              Visa filing,
            </motion.span>
            <motion.span
              {...rise(0.2)}
              className="display tt-xl block text-[clamp(2.6rem,7vw,4.6rem)] text-ink"
            >
              done properly.
            </motion.span>
            <motion.span
              {...rise(0.28)}
              className="display-wide tt-xl mt-2 block text-[clamp(2.6rem,7vw,4.6rem)] text-ink"
            >
              <span className="text-stamp">Fifteen years</span> of it.
            </motion.span>
          </h1>

          <motion.p
            {...rise(0.36)}
            className="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-ink-70"
          >
            Tell us where you&apos;re going. We scrutinise your documents, book
            the consulate appointment, meet you at the VFS centre and keep you
            updated until the passport is back in your hands.
          </motion.p>

          <motion.div {...rise(0.44)} className="mt-8">
            <DestinationSearch />
          </motion.div>

          <motion.ul
            {...rise(0.54)}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {proof.map((item) => (
              <li
                key={item}
                className="field-label flex items-center gap-2 text-ink-70"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-granted" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Signature: the sticker stack, top one stamped on arrival */}
        <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, y: 26, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.3, duration: 0.75, ease: easeReveal }}
            className="relative"
          >
            <div
              aria-hidden
              className="absolute -top-6 right-6 left-6 h-44 origin-bottom rotate-[3.5deg] rounded-sticker border border-rule bg-card shadow-[0_10px_24px_-20px_rgba(16,27,45,0.6)]"
            />
            <div
              aria-hidden
              className="absolute -top-3 right-3 left-3 h-44 origin-bottom rotate-[-2deg] rounded-sticker border border-rule bg-card shadow-[0_10px_24px_-20px_rgba(16,27,45,0.6)]"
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
              <VisaSticker destination={front} variant="hero" stamp={false} />

              <div className="absolute top-11 right-4 origin-top-right scale-[0.7] sm:top-12 sm:right-6 sm:scale-100">
                <motion.div
                  initial={{ opacity: 0, scale: 2.1, rotate: -34 }}
                  animate={{ opacity: 1, scale: 1, rotate: -11 }}
                  transition={{ ...springUI, delay: 1.05 }}
                  className="origin-center"
                >
                  <StampMark label="e-Visa" sub="Tourist · 2–3 days" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          <motion.p
            {...rise(1.35)}
            className="mrz mt-4 text-ink-50"
          >
            Fee and processing time as published for this route
          </motion.p>
        </div>
      </div>
    </section>
  );
}
