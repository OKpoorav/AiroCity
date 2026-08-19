"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { CircleCheck, CircleDot, Clock3, Play, X } from "lucide-react";
import { dashboardStill, heroVideo } from "@/lib/hero-video";
import { springSnappy, springUI } from "@/lib/motion";

const stateIcon = {
  done: { Icon: CircleCheck, className: "text-emerald-600" },
  live: { Icon: CircleDot, className: "text-brand" },
  wait: { Icon: Clock3, className: "text-amber-500" },
} as const;

/** The partner dashboard, drawn at hero size. */
function DashboardStill() {
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col bg-paper">
      {/* Window chrome, so it reads as software rather than as a table we
          invented for the page. */}
      <div className="flex items-center gap-2 border-b border-rule bg-wash px-3 py-2">
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-stamp/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
        </span>
        <span className="meta ml-2 truncate rounded-full bg-card px-2.5 py-0.5 text-ink-50">
          airocity.in/partner
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        <nav className="hidden w-[8.75rem] shrink-0 flex-col gap-0.5 border-r border-rule bg-wash/60 p-2 sm:flex">
          {dashboardStill.nav.map((item) => (
            <span
              key={item}
              className={`truncate rounded-md px-2 py-1.5 text-[0.72rem] ${
                item === dashboardStill.activeNav
                  ? "bg-brand/10 font-semibold text-brand"
                  : "text-ink-50"
              }`}
            >
              {item}
            </span>
          ))}
        </nav>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2 border-b border-rule px-3 py-2">
            <span className="text-[0.85rem] leading-none">🇦🇪</span>
            <span className="truncate text-[0.8rem] font-semibold text-ink">
              {dashboardStill.destination}
            </span>
            <span className="meta ml-auto shrink-0 text-ink-50">
              {dashboardStill.travellers}
            </span>
          </div>

          <div className="flex gap-1 border-b border-rule px-3 pt-2">
            {dashboardStill.tabs.map((tab, i) => (
              <span
                key={tab}
                className={`rounded-t-md px-2 py-1 text-[0.7rem] ${
                  i === 0
                    ? "border-b-2 border-brand font-semibold text-brand"
                    : "text-ink-50"
                }`}
              >
                {tab}
              </span>
            ))}
          </div>

          <ul className="flex min-h-0 flex-1 flex-col overflow-hidden pb-7">
            {dashboardStill.rows.map((r) => {
              const { Icon, className } = stateIcon[r.state];
              return (
                <li
                  key={r.name}
                  className="flex flex-1 items-center justify-between gap-3 border-b border-rule/70 px-3 last:border-0"
                >
                  <span className="text-[0.78rem] text-ink-70">{r.name}</span>
                  <span className="flex items-center gap-1.5 text-[0.74rem] text-ink-50">
                    <Icon size={12} aria-hidden className={className} />
                    {r.status}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Lightbox({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape always leaves, Tab stays inside, the page behind holds still.
  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), video, iframe, [tabindex]:not([tabindex="-1"])',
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
  }, [onClose]);

  return (
    <motion.div
      key="scrim"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      className="scrim fixed inset-0 z-[70] flex items-center justify-center p-5"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={heroVideo.title}
        layoutId="hero-clip"
        transition={springUI}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-deep shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="focus-ring press absolute top-3 right-3 z-10 rounded-full bg-black/45 p-2 text-white"
        >
          <X size={18} />
        </button>

        <div className="aspect-video w-full">
          {heroVideo.embedUrl ? (
            <iframe
              src={`${heroVideo.embedUrl}?autoplay=1`}
              title={heroVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : heroVideo.src ? (
            <video
              src={heroVideo.src}
              poster={heroVideo.poster ?? undefined}
              controls
              autoPlay
              playsInline
              className="h-full w-full bg-black"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
              <span className="field-label text-white/45">
                Clip not uploaded yet
              </span>
              <p className="max-w-md text-[0.95rem] leading-relaxed text-white/70">
                Add the film to{" "}
                <code className="font-mono text-white/90">/public</code> and set{" "}
                <code className="font-mono text-white/90">src</code> — or paste
                the YouTube embed URL into{" "}
                <code className="font-mono text-white/90">embedUrl</code> — in{" "}
                <code className="font-mono text-white/90">
                  src/lib/hero-video.ts
                </code>
                .
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HeroVideo() {
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  return (
    <>
      <div className="overflow-hidden rounded-sticker border border-rule bg-card">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <motion.div layoutId="hero-clip" className="absolute inset-0">
            {heroVideo.poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={heroVideo.poster}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <DashboardStill />
            )}
          </motion.div>

          {/* The whole frame is the control: a still with a play button on it
              is a promise that anywhere on it will play. */}
          <motion.button
            ref={openerRef}
            type="button"
            onClick={() => setOpen(true)}
            whileHover="hover"
            whileTap="tap"
            aria-label={`Play: ${heroVideo.title}`}
            className="focus-ring absolute inset-0 grid place-items-center bg-ink/[0.04] transition-colors duration-200 hover:bg-ink/[0.08]"
          >
            <motion.span
              variants={{ hover: { scale: 1.07 }, tap: { scale: 0.94 } }}
              transition={springSnappy}
              className="grid h-16 w-16 place-items-center rounded-full bg-deep/90 text-white shadow-[0_14px_34px_-12px_rgba(22,36,46,0.85)] ring-4 ring-white/45 backdrop-blur-sm"
            >
              <Play size={22} aria-hidden className="translate-x-[1px] fill-white" />
            </motion.span>
          </motion.button>

          <span className="meta pointer-events-none absolute right-3 bottom-3 rounded-full bg-deep/80 px-2 py-0.5 text-white/90">
            {heroVideo.duration}
          </span>
        </div>

        <a
          href="/b2b-login"
          className="focus-ring block border-t border-rule px-4 py-3 text-center text-[0.82rem] text-ink-50 transition-colors duration-100 hover:bg-brand/5 hover:text-brand active:bg-brand/10"
        >
          Agent? Sign in for net rates
        </a>
      </div>

      {/* Portalled to the body: the hero is its own stacking context, and a
          scrim that only covers part of the page is worse than none. */}
      {typeof document === "undefined"
        ? null
        : createPortal(
            <AnimatePresence>
              {open ? <Lightbox onClose={close} /> : null}
            </AnimatePresence>,
            document.body,
          )}
    </>
  );
}
