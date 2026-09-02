"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogIn, Menu, X } from "lucide-react";
import { springSheet, springUI } from "@/lib/motion";
import { DestinationSearch } from "./destination-search";
import { Logo } from "./logo";

const nav = [
  { label: "Visas", href: "#destinations" },
  { label: "For agents", href: "#b2b" },
  { label: "Clients", href: "#testimonials" },
  { label: "Meet us", href: "#events" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hideSearch, setHideSearch] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // On a phone the chrome is a sixth of the screen, so the search row gives
    // its height back while you read and returns the moment you scroll up —
    // the direction of the gesture says which one you want.
    let last = window.scrollY;
    // Momentum and rubber-banding both produce small reversals, so the row
    // only changes its mind after 48px of travel in one direction.
    let travel = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const delta = y - last;
      if (delta > 0 !== travel > 0) travel = 0;
      travel += delta;
      if (y < 140) {
        setHideSearch(false);
        travel = 0;
      } else if (travel > 48) {
        setHideSearch(true);
        travel = 0;
      } else if (travel < -48) {
        setHideSearch(false);
        travel = 0;
      }
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={`scroll-edge sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "material" : "bg-paper"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="focus-ring press shrink-0 rounded-sm">
          <Logo width={180} priority className="h-auto w-[140px] sm:w-[180px]" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-sm text-[0.92rem] text-ink-70 transition-colors duration-100 hover:text-ink active:text-ink-50"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+919084597345"
            className="focus-ring hidden rounded-full px-3 py-2 text-[0.92rem] text-ink-70 transition-colors hover:text-ink xl:block"
          >
            +91 90845 97345
          </a>
          <a
            href="/enquire"
            className="focus-ring press-lift hidden rounded-full border border-brand/30 px-4 py-2.5 text-[0.92rem] font-medium text-brand sm:block"
          >
            Enquire
          </a>
          <a
            href="/b2b-login"
            className="focus-ring press-lift flex items-center gap-2 rounded-full bg-stamp px-5 py-2.5 text-[0.92rem] font-semibold text-white"
          >
            <LogIn size={16} aria-hidden />
            B2B login
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="focus-ring press -mr-1 ml-1 rounded-sm p-2 lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* The search is chrome, not hero decoration: it sits on the same
          surface as the nav, keeps its place on every scroll position, and
          gives height back once the page has moved. */}
      <motion.div
        animate={{ height: hideSearch ? 0 : "auto", opacity: hideSearch ? 0 : 1 }}
        transition={springUI}
        className={`border-t border-rule/70 lg:!h-auto lg:!opacity-100 ${
          hideSearch ? "overflow-hidden" : ""
        }`}
      >
        <div
          className={`mx-auto max-w-[1240px] px-5 transition-[padding] duration-300 ease-out sm:px-8 ${
            scrolled ? "py-2" : "py-3"
          }`}
        >
          <DestinationSearch compact={scrolled} />
        </div>
      </motion.div>

      {/* Opens downward from the button that triggered it, and leaves the
          same way. */}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={springSheet}
            style={{ transformOrigin: "top right" }}
            className="material overflow-hidden border-t border-rule lg:hidden"
          >
            <nav className="flex flex-col px-5 pb-5">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring -mx-2 border-b border-rule px-2 py-3.5 text-[1.05rem] text-ink transition-colors duration-100 active:bg-brand/6"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/enquire"
                onClick={() => setOpen(false)}
                className="focus-ring -mx-2 border-b border-rule px-2 py-3.5 text-[1.05rem] text-ink transition-colors duration-100 active:bg-brand/6"
              >
                Enquire
              </a>
              <a
                href="tel:+919084597345"
                onClick={() => setOpen(false)}
                className="focus-ring -mx-2 px-2 py-3.5 text-[1.05rem] text-ink transition-colors duration-100 active:bg-brand/6"
              >
                +91 90845 97345
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
