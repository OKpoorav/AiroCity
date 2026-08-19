"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { affiliations } from "@/lib/affiliations";
import { easeReveal } from "@/lib/motion";

/** Enough copies that the track outruns a wide screen before it loops. */
const half = [...affiliations, ...affiliations, ...affiliations];
const track = [...half, ...half];

export function Affiliations() {
  return (
    <section aria-label="Affiliations and recognition" className="bg-paper">
      <div className="mx-auto max-w-[1240px] pt-16 pb-12 lg:pt-20 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: easeReveal }}
          className="px-5 text-center sm:px-8"
        >
          <span className="field-label inline-block rounded-full bg-brand/8 px-3 py-1.5 text-brand">
            Trusted by travel teams
          </span>
          <h2 className="display tt-lg mt-5 text-[clamp(1.6rem,3.4vw,2.3rem)] text-ink">
            Our affiliations and recognition
          </h2>
        </motion.div>

        {/* It drifts on its own and stops under the pointer, so a logo can be
            read without chasing it. Edges fade rather than cut. */}
        <div
          className="marquee mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
        >
          <div className="marquee-logos flex w-max gap-4 px-2">
            {track.map((a, i) => (
              <div
                key={`${a.name}-${i}`}
                aria-hidden={i >= affiliations.length}
                className="flex h-28 w-[11rem] shrink-0 items-center justify-center rounded-sticker border border-rule bg-card px-5 shadow-[0_10px_28px_-24px_rgba(29,42,51,0.55)] sm:h-32 sm:w-[13rem]"
              >
                <Image
                  src={a.logo}
                  alt={i < affiliations.length ? a.name : ""}
                  width={a.width}
                  height={40}
                  className="h-auto max-h-12 w-auto object-contain opacity-80"
                  style={{ width: a.width }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
