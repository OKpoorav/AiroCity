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
  const [open, setOpen] = useState(false);
  const [searchStuck, setSearchStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Once the hero's search has scrolled past, the header keeps one within
  // reach. Pages without a hero search (login, enquiry) never show it.
  useEffect(() => {
    const hero = document.getElementById("search");
    if (!hero) return;
    const io = new IntersectionObserver(
      ([entry]) =>
        setSearchStuck(
          !entry.isIntersecting && entry.boundingClientRect.top < 0,
        ),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      data-search={searchStuck}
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

      {/* Docked under the bar rather than inside it: the header's own height
          never changes, so nothing below it jumps when the row appears. */}
      <AnimatePresence initial={false}>
        {searchStuck && !open ? (
          <motion.div
            key="sticky-search"
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={springUI}
            style={{ transformOrigin: "top center" }}
            data-scrolled="true"
            className="scroll-edge absolute inset-x-0 top-full hidden bg-wash/95 backdrop-blur-xl lg:block"
          >
            <div className="mx-auto max-w-[840px] px-5 py-3 sm:px-8">
              <DestinationSearch id="search-sticky" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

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
