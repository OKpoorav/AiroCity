"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, X } from "lucide-react";
import { testimonials, type Testimonial } from "@/lib/testimonials";
import { springUI } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

/** Poster stand-in until real frames are supplied. */
function PosterFallback({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="flex h-full w-full items-center justify-center bg-surface">
      <span className="display tt-sm text-[2.6rem] text-brand/25">
        {initials}
      </span>
    </div>
  );
}

function Poster({ item }: { item: Testimonial }) {
  return item.poster ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.poster} alt="" className="h-full w-full object-cover" />
  ) : (
    <PosterFallback name={item.company} />
  );
}

function Card({
  item,
  isOpen,
  onPlay,
}: {
  item: Testimonial;
  isOpen: boolean;
  onPlay: (t: Testimonial) => void;
}) {
  return (
    <figure className="group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-sticker border border-rule bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_18px_40px_-26px_rgba(29,42,51,0.5)] sm:w-auto">
      <button
        type="button"
        onClick={() => onPlay(item)}
        aria-label={`Play the clip from ${item.name}, ${item.company}`}
        className="focus-ring press relative block aspect-[4/3] w-full overflow-hidden border-b border-rule"
      >
        {/* The poster is the same object as the player: it grows into it and
            shrinks back to the card it came from. */}
        {isOpen ? (
          <div className="h-full w-full bg-surface" />
        ) : (
          <motion.div layoutId={`clip-${item.id}`} className="h-full w-full">
            <Poster item={item} />
          </motion.div>
        )}

        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-stamp text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
            <Play size={20} fill="currentColor" aria-hidden />
          </span>
        </span>

        <span className="meta absolute right-3 bottom-3 rounded-full bg-black/55 px-2 py-1 text-white/90">
          {item.duration}
        </span>
      </button>

      <figcaption className="flex flex-1 flex-col p-4">
        <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-ink-70">
          “{item.pullQuote}”
        </blockquote>
        {/* Fixed height, so the rule above the name lands on the same line in
            every card however long the quote runs. */}
        <div className="mt-4 h-[4.5rem] shrink-0 border-t border-rule pt-3">
          <div className="truncate text-[0.95rem] font-semibold text-ink">
            {item.name}
          </div>
          <div className="meta mt-1 line-clamp-2 text-ink-50">
            {item.role} · {item.company} · {item.city}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const [playing, setPlaying] = useState<Testimonial | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((t: Testimonial) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setPlaying(t);
  }, []);

  const close = useCallback(() => {
    setPlaying(null);
    openerRef.current?.focus();
  }, []);

  // A modal has one job the page underneath must not interfere with: Escape
  // always leaves, Tab never wanders out, and the page behind stops scrolling.
  useEffect(() => {
    if (!playing) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), video, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [playing, close]);

  return (
    <section id="testimonials" className="bg-paper">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          label="Partners"
          title="The agencies that file through us."
          blurb="Short clips from travel agencies and corporate travel desks on what changed after moving their filing to Airocity."
        />

        {/* One card at a time on a phone, with the scroller's own momentum and
            snapping; a plain grid once there is room for four. */}
        <div className="rail -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {testimonials.map((t) => (
            <Card
              key={t.id}
              item={t}
              isOpen={playing?.id === t.id}
              onPlay={open}
            />
          ))}
        </div>
      </div>

      {/* A modal task: the surface arrives, the page dims behind it. */}
      <AnimatePresence>
        {playing ? (
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            className="scrim fixed inset-0 z-[60] flex items-center justify-center p-5"
          >
            <motion.div
              ref={dialogRef}
              key="player"
              role="dialog"
              aria-modal="true"
              aria-label={`${playing.name}, ${playing.company}`}
              layout
              transition={springUI}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-deep shadow-2xl"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close"
                className="focus-ring press absolute top-3 right-3 z-10 rounded-full bg-black/45 p-2 text-white"
              >
                <X size={18} />
              </button>

              <motion.div
                layoutId={`clip-${playing.id}`}
                className="aspect-video w-full"
              >
                {playing.videoUrl ? (
                  <video
                    src={playing.videoUrl}
                    poster={playing.poster || undefined}
                    controls
                    autoPlay
                    className="h-full w-full bg-black"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
                    <span className="field-label text-white/45">
                      Clip not uploaded yet
                    </span>
                    <p className="max-w-sm text-[0.95rem] leading-relaxed text-white/70">
                      Add the filmed testimonial to{" "}
                      <code className="font-mono text-white/90">
                        /public/testimonials/
                      </code>{" "}
                      and set its path in{" "}
                      <code className="font-mono text-white/90">
                        src/lib/testimonials.ts
                      </code>
                      .
                    </p>
                  </div>
                )}
              </motion.div>

              <div className="flex items-baseline justify-between gap-4 border-t border-white/10 px-5 py-4">
                <div>
                  <div className="text-[0.98rem] font-semibold text-white">
                    {playing.name}
                  </div>
                  <div className="meta mt-1 text-white/55">
                    {playing.role} · {playing.company} · {playing.city}
                  </div>
                </div>
                <span className="meta text-white/45">{playing.duration}</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
