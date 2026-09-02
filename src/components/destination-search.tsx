"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Search } from "lucide-react";
import { destinations, formatFee, type Destination } from "@/lib/destinations";
import { springSnappy } from "@/lib/motion";
import { Toast } from "./toast";

const materialEnter = { opacity: 0, y: -6, scale: 0.97, filter: "blur(8px)" };
const materialShown = { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" };

/** What people type versus what the consulate calls the country. */
const aliases: Record<string, string[]> = {
  uae: ["dubai", "abu dhabi", "emirates", "sharjah"],
  usa: ["america", "united states", "us", "new york"],
  "united-kingdom": ["uk", "britain", "england", "london", "scotland"],
  china: ["shanghai", "beijing", "prc"],
  russia: ["moscow"],
  switzerland: ["swiss", "zurich", "geneva", "schengen"],
  qatar: ["doha"],
  egypt: ["cairo"],
  kenya: ["nairobi", "safari"],
  georgia: ["tbilisi"],
  jordan: ["amman", "petra"],
  azerbaijan: ["baku"],
  singapore: ["sg"],
  bangladesh: ["dhaka"],
  laos: ["vientiane"],
};

const visaTypes = ["All visa types", "Tourist", "Business"] as const;
type VisaType = (typeof visaTypes)[number];

function matches(d: Destination, q: string) {
  if (!q) return true;
  const haystack = [
    d.country,
    d.officialName,
    d.region,
    d.issuedAs,
    d.category,
    ...(aliases[d.slug] ?? []),
  ]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

/**
 * The native select can't be styled and drops a grey system menu on top of the
 * bar. This is the same control, built as a listbox: it opens from the button
 * it belongs to, tracks the keyboard, and closes back into it.
 */
function TypeMenu({
  value,
  onChange,
}: {
  value: VisaType;
  onChange: (t: VisaType) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuId = useId();

  // The menu takes the keyboard when it opens, and hands it back on close.
  useEffect(() => {
    if (open) menuRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const commit = (t: VisaType) => {
    onChange(t);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={wrapRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setActive(visaTypes.indexOf(value));
          setOpen((v) => !v);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setActive(visaTypes.indexOf(value));
            setOpen(true);
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        className="focus-ring flex items-center gap-1.5 rounded-full py-2 pr-2.5 pl-3 text-[0.92rem] whitespace-nowrap text-ink-70 transition-colors duration-100 hover:bg-brand/6 hover:text-ink active:bg-brand/12"
      >
        {value}
        <ChevronDown
          size={15}
          aria-hidden
          className={`text-ink-50 transition-transform duration-200 ease-out ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.ul
            key="type-menu"
            id={menuId}
            role="listbox"
            aria-label="Type of visa"
            tabIndex={-1}
            initial={materialEnter}
            animate={materialShown}
            exit={materialEnter}
            transition={springSnappy}
            // It belongs to the button, so it grows out of the button's corner.
            style={{ transformOrigin: "top right" }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                setOpen(false);
                triggerRef.current?.focus();
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((i) => (i + 1) % visaTypes.length);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((i) => (i === 0 ? visaTypes.length - 1 : i - 1));
              } else if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                commit(visaTypes[active]);
              }
            }}
            ref={menuRef}
            className="absolute top-full right-0 z-50 mt-2 w-[11.5rem] overflow-hidden rounded-xl border border-rule bg-card p-1 shadow-[0_24px_50px_-24px_rgba(29,42,51,0.45)] outline-none"
          >
            {visaTypes.map((t, i) => (
              <li key={t} role="option" aria-selected={t === value}>
                <button
                  type="button"
                  onPointerEnter={() => setActive(i)}
                  onClick={() => commit(t)}
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[0.92rem] transition-colors duration-100 ${
                    i === active ? "bg-brand/8" : ""
                  } ${t === value ? "font-semibold text-ink" : "text-ink-70"}`}
                >
                  <Check
                    size={14}
                    aria-hidden
                    className={t === value ? "text-brand" : "text-transparent"}
                  />
                  {t}
                </button>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

type DestinationSearchProps = {
  id?: string;
  /** Shrinks the bar once the page has scrolled, so the chrome gives space back. */
  compact?: boolean;
};

export function DestinationSearch({
  id = "search",
  compact = false,
}: DestinationSearchProps) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<VisaType>("All visa types");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const [toast, setToast] = useState<string | null>(null);
  // Stable, so typing in the field doesn't restart the toast's own timer.
  const clearToast = useCallback(() => setToast(null), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const byType =
      type === "All visa types"
        ? destinations
        : destinations.filter((d) => d.category === type);
    const found = byType.filter((d) => matches(d, q));
    return (q ? found : found.filter((d) => d.popular).concat(found)).slice(
      0,
      6,
    );
  }, [query, type]);

  const deduped = useMemo(
    () => results.filter((d, i) => results.findIndex((x) => x.slug === d.slug) === i),
    [results],
  );

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  /**
   * TEMPORARY: the per-destination pages don't exist yet, so picking a route
   * says so rather than dropping people somewhere that isn't what they asked
   * for. Swap the toast for `router.push(`/visa/${picked.slug}`)` once those
   * pages are built.
   */
  const go = (picked?: Destination) => {
    setOpen(false);
    if (picked) {
      setQuery(picked.country);
      setToast(`${picked.country} ${picked.category.toLowerCase()} visa page isn't built yet.`);
      return;
    }
    document
      .getElementById("destinations")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const choose = (index: number) => go(deduped[index]);

  return (
    <div ref={wrapRef} className="relative" id={id}>
      <Toast message={toast} onClose={clearToast} />
      {/* One line, the width of the page. Labels live in the placeholders,
          because a bar that sits in the chrome all day shouldn't shout. */}
      <div
        className={`flex items-center gap-1 rounded-full border border-rule bg-card pr-1.5 pl-4 shadow-[0_10px_30px_-24px_rgba(29,42,51,0.55)] transition-[height] duration-300 ease-out ${
          compact ? "h-12" : "h-[3.4rem]"
        }`}
      >
        <Search size={18} className="shrink-0 text-ink-50" aria-hidden />

        <label htmlFor={`${listId}-input`} className="sr-only">
          Where are you going
        </label>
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
              setActive((i) => (i + 1) % Math.max(deduped.length, 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) =>
                i === 0 ? Math.max(deduped.length - 1, 0) : i - 1,
              );
            } else if (e.key === "Enter") {
              e.preventDefault();
              if (open) choose(active);
              else go(deduped[0]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder="Where are you going?"
          className="ml-2 h-full min-w-0 flex-1 bg-transparent text-[0.98rem] text-ink outline-none placeholder:text-ink-50/80"
        />

        <div className="hidden h-6 w-px shrink-0 bg-rule sm:block" />

        {/* Visa type */}
        <div className="hidden sm:block">
          <TypeMenu
            value={type}
            onChange={(t) => {
              setType(t);
              setActive(0);
              setOpen(true);
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => go(deduped[active] ?? deduped[0])}
          aria-label="Search visas"
          className={`focus-ring press flex shrink-0 items-center justify-center gap-2 rounded-full bg-stamp font-semibold text-white transition-[height,padding] duration-300 ease-out ${
            compact ? "h-9 px-4" : "h-11 px-5"
          }`}
        >
          <Search size={16} aria-hidden className="sm:hidden" />
          <span className="hidden text-[0.92rem] sm:inline">Search visas</span>
        </button>
      </div>

      {/* The list is a material arriving, not a box appearing: it blurs and
          scales in from the field it belongs to, and leaves the same way. */}
      <AnimatePresence initial={false}>
        {open && deduped.length > 0 ? (
          <motion.ul
            key="results"
            id={listId}
            role="listbox"
            initial={materialEnter}
            animate={materialShown}
            exit={materialEnter}
            transition={springSnappy}
            style={{ transformOrigin: "top center" }}
            className="absolute top-full left-0 z-40 mt-2 w-full max-w-[40rem] overflow-hidden rounded-2xl border border-rule bg-card shadow-[0_28px_60px_-28px_rgba(29,42,51,0.45)]"
          >
            <li className="flex items-center justify-between gap-3 border-b border-rule px-4 py-2.5">
              <span className="field-label text-ink-50">
                {query.trim() ? "Matches" : "Most requested"}
              </span>
              {/* The type control doesn't fit the bar on a phone, so it comes
                  back here, where the results it filters are. */}
              <span className="flex gap-1 sm:hidden">
                {visaTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setType(t);
                      setActive(0);
                    }}
                    className={`field-label rounded-full px-2 py-1 transition-colors duration-100 ${
                      t === type
                        ? "bg-brand/10 text-brand"
                        : "text-ink-50 active:bg-brand/8"
                    }`}
                  >
                    {t === "All visa types" ? "All" : t}
                  </button>
                ))}
              </span>
              <span className="field-label hidden text-ink-50 sm:block">
                {type === "All visa types" ? "All types" : `${type} only`}
              </span>
            </li>
            {deduped.map((d, i) => (
              <li key={d.slug} role="option" aria-selected={i === active}>
                <button
                  type="button"
                  onPointerEnter={() => setActive(i)}
                  onPointerDown={() => setActive(i)}
                  onClick={() => choose(i)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-100 active:bg-brand/12 ${
                    i === active ? "bg-brand/6" : ""
                  }`}
                >
                  <span className="text-lg leading-none">{d.flag}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.98rem] font-medium text-ink">
                      {d.country}
                    </span>
                    <span className="meta block text-ink-50">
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

        {open && deduped.length === 0 ? (
          <motion.div
            key="empty"
            initial={materialEnter}
            animate={materialShown}
            exit={materialEnter}
            transition={springSnappy}
            style={{ transformOrigin: "top center" }}
            className="absolute top-full left-0 z-40 mt-2 w-full max-w-[40rem] rounded-2xl border border-rule bg-card px-4 py-5 text-[0.95rem] text-ink-70 shadow-lg"
          >
            <p>
              No {type === "All visa types" ? "" : `${type.toLowerCase()} `}visa
              listed for “{query}”. Tell us where you are sending them and
              we&apos;ll come back with what that consulate needs.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="/enquire"
                className="focus-ring press rounded-full bg-stamp px-4 py-2 text-[0.85rem] font-semibold text-white"
              >
                Send an enquiry
              </a>
              <a
                href="tel:+919084597345"
                className="focus-ring press rounded-full border border-brand/30 px-4 py-2 text-[0.85rem] font-semibold text-brand"
              >
                +91 90845 97345
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
