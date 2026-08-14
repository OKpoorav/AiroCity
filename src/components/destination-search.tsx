"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
import { destinations, formatFee } from "@/lib/destinations";
import { springSnappy } from "@/lib/motion";

const materialEnter = {
  opacity: 0,
  y: -6,
  scale: 0.97,
  filter: "blur(8px)",
};

const materialShown = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
};

type DestinationSearchProps = {
  /** Anchor target. Unique per instance — the page renders two. */
  id?: string;
  tone?: "ink" | "paper";
};

export function DestinationSearch({
  id = "search",
  tone = "ink",
}: DestinationSearchProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = q
      ? destinations.filter(
          (d) =>
            d.country.toLowerCase().includes(q) ||
            d.officialName.toLowerCase().includes(q) ||
            d.region.toLowerCase().includes(q),
        )
      : destinations.filter((d) => d.popular);
    return pool.slice(0, 6);
  }, [query]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const choose = (index: number) => {
    const picked = results[index];
    if (!picked) return;
    setQuery(picked.country);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className="relative" id={id}>
      <label
        htmlFor={`${listId}-input`}
        className={`field-label ${
          tone === "paper" ? "text-paper/60" : "text-ink-50"
        }`}
      >
        Where are you going?
      </label>

      <div className="mt-2 flex items-stretch gap-2 rounded-full border border-ink/15 bg-card p-1.5 pl-4 shadow-[0_1px_0_rgba(16,27,45,0.06)] transition-colors focus-within:border-ink/45">
        <Search
          size={18}
          className="mt-3 shrink-0 self-start text-ink-50"
          aria-hidden
        />
        <input
          id={`${listId}-input`}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0); // a new query means a new first match
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActive((i) => (i + 1) % Math.max(results.length, 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) =>
                i === 0 ? Math.max(results.length - 1, 0) : i - 1,
              );
            } else if (e.key === "Enter" && open) {
              e.preventDefault();
              choose(active);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder="UAE, Singapore, Qatar…"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-[1.05rem] text-ink outline-none placeholder:text-ink-50/70"
        />
        <button
          type="button"
          className="focus-ring press-lift flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-[0.95rem] font-medium text-paper"
        >
          <span className="hidden sm:inline">Check my visa</span>
          <ArrowRight size={17} />
        </button>
      </div>

      {/* The list is a material arriving, not a box appearing: it blurs and
          scales in from the field it belongs to, and leaves the same way. */}
      <AnimatePresence initial={false}>
        {open && results.length > 0 ? (
        <motion.ul
          key="results"
          id={listId}
          role="listbox"
          initial={materialEnter}
          animate={materialShown}
          exit={materialEnter}
          transition={springSnappy}
          style={{ transformOrigin: "top center" }}
          className="absolute top-full right-0 left-0 z-40 mt-2 overflow-hidden rounded-2xl border border-rule bg-card shadow-[0_28px_60px_-30px_rgba(16,27,45,0.5)]"
        >
          <li className="field-label border-b border-rule px-4 py-2.5 text-ink-50">
            {query.trim() ? "Matches" : "Popular destinations"}
          </li>
          {results.map((d, i) => (
            <li key={d.slug} role="option" aria-selected={i === active}>
              <button
                type="button"
                onPointerEnter={() => setActive(i)}
                onPointerDown={() => setActive(i)}
                onClick={() => choose(i)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-100 active:bg-ink/12 ${
                  i === active ? "bg-ink/6" : ""
                }`}
              >
                <span className="text-lg leading-none">{d.flag}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.98rem] font-medium text-ink">
                    {d.country}
                  </span>
                  <span className="mrz block text-ink-50">
                    {d.category} {d.issuedAs} · {d.processing}
                  </span>
                </span>
                <span className="font-mono text-[0.85rem] font-medium text-ink">
                  {formatFee(d)}
                </span>
              </button>
            </li>
          ))}
        </motion.ul>
        ) : null}

        {open && results.length === 0 ? (
          <motion.div
            key="empty"
            initial={materialEnter}
            animate={materialShown}
            exit={materialEnter}
            transition={springSnappy}
            style={{ transformOrigin: "top center" }}
            className="absolute top-full right-0 left-0 z-40 mt-2 rounded-2xl border border-rule bg-card px-4 py-5 text-[0.95rem] text-ink-70 shadow-lg"
          >
            No match for “{query}” on this page. Call us on +91 90845 97345 and
            we&apos;ll tell you what that consulate needs.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
