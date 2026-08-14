"use client";

import { motion } from "motion/react";
import { CalendarDays, MapPin, Store } from "lucide-react";
import { tradeEvents, type TradeEvent } from "@/lib/events";
import { easeReveal } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

/** Stand-in artwork until event images are supplied. */
function EventArt({ event }: { event: TradeEvent }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center border-b border-rule bg-surface">
      <span className="display-wide tt-sm px-4 text-center text-[1.6rem] text-brand/25">
        {event.name}
      </span>
    </div>
  );
}

function EventCard({ event, index }: { event: TradeEvent; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: easeReveal }}
      className="group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-sticker border border-rule bg-card sm:w-auto transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_18px_40px_-26px_rgba(29,42,51,0.5)]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        {event.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={event.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <EventArt event={event} />
        )}
        <span className="field-label absolute top-3 left-3 rounded-full bg-stamp px-2.5 py-1 text-white">
          {event.booth}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="display tt-sm text-[1.35rem] text-ink">{event.name}</h3>
        <p className="mt-1 text-[0.9rem] leading-snug text-ink-50">
          {event.edition}
        </p>

        <dl className="mt-4 space-y-2 border-t border-rule pt-3">
          <div className="flex items-center gap-2">
            <CalendarDays size={14} className="shrink-0 text-brand" aria-hidden />
            <dt className="sr-only">Dates</dt>
            <dd className="meta text-ink-70">{event.dates}</dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} className="shrink-0 text-brand" aria-hidden />
            <dt className="sr-only">Venue</dt>
            <dd className="meta text-ink-70">
              {event.venue}, {event.city}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <Store size={14} className="shrink-0 text-brand" aria-hidden />
            <dt className="sr-only">Stand</dt>
            <dd className="meta text-ink-70">
              {event.hall} · {event.booth}
            </dd>
          </div>
        </dl>

        <a
          href="#enquire"
          className="focus-ring mt-4 block rounded-full border border-brand/30 px-4 py-2.5 text-center text-[0.88rem] font-semibold text-brand transition-colors duration-100 hover:bg-brand/6 active:bg-brand/12"
        >
          Book a meeting
        </a>
      </div>
    </motion.li>
  );
}

export function Events() {
  return (
    <section id="events" className="bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          label="Meet us"
          title="We'll be on the floor. Come find the stand."
          blurb="Airocity takes a stand at the travel trade shows our partners attend. Book a slot on the card below and we'll keep the time free."
        />

        <ul className="rail -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {tradeEvents.map((e, i) => (
            <EventCard key={e.id} event={e} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
