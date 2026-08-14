"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { springSheet } from "@/lib/motion";

const nav = [
  { label: "Visas", href: "#destinations" },
  { label: "How it works", href: "#how" },
  { label: "What we handle", href: "#promise" },
  { label: "Questions", href: "#faq" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={`scroll-edge sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "material" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="focus-ring press flex items-baseline gap-2 rounded-sm"
        >
          <span className="display-wide tt-sm text-[1.35rem]">Airocity</span>
          <span className="field-label hidden text-ink-50 sm:inline">
            Visas
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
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
            className="focus-ring press hidden rounded-full px-4 py-2 text-[0.92rem] text-ink-70 transition-colors hover:text-ink sm:block"
          >
            +91 90845 97345
          </a>
          <a
            href="#search"
            className="focus-ring press-lift rounded-full bg-ink px-5 py-2.5 text-[0.92rem] font-medium text-paper"
          >
            Check my visa
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="focus-ring press -mr-1 ml-1 rounded-sm p-2 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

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
            className="material overflow-hidden md:hidden"
          >
            <nav className="flex flex-col px-5 pb-5">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring -mx-2 border-b border-rule px-2 py-3.5 text-[1.05rem] text-ink transition-colors duration-100 active:bg-ink/6"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="tel:+919084597345"
                onClick={() => setOpen(false)}
                className="focus-ring -mx-2 px-2 py-3.5 text-[1.05rem] text-ink transition-colors duration-100 active:bg-ink/6"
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
