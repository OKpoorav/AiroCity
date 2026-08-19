"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Search } from "lucide-react";
import { destinations, formatFee, type Destination } from "@/lib/destinations";
import { springSnappy } from "@/lib/motion";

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

type DestinationSearchProps = {
  /** Anchor target. Unique per instance — the page renders two. */
  id?: string;
};

export function DestinationSearch({ id = "search" }: DestinationSearchProps) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<VisaType>("All visa types");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const router = useRouter();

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
   * A search that only fills its own field is a dead end. Picking a route
   * starts the enquiry for it, prefilled; searching with nothing chosen falls
   * back to the full list further down the page.
   */
  const go = (picked?: Destination) => {
    setOpen(false);
    if (picked) {
      setQuery(picked.country);
      router.push(`/enquire?to=${picked.slug}`);
      return;
    }
    document
      .getElementById("destinations")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const choose = (index: number) => go(deduped[index]);

  return (
    <div ref={wrapRef} className="relative" id={id}>
      <div className="flex flex-col gap-2 rounded-2xl border border-rule bg-card p-2 shadow-[0_18px_44px_-32px_rgba(29,42,51,0.5)] sm:flex-row sm:items-stretch sm:rounded-full sm:p-1.5">
        {/* Where */}
        <div className="flex min-w-0 flex-1 items-center gap-3 px-3 sm:pl-4">
          <Search size={18} className="shrink-0 text-ink-50" aria-hidden />
          <div className="min-w-0 flex-1 py-1.5">
            <label
              htmlFor={`${listId}-input`}
              className="field-label block whitespace-nowrap text-ink-50"
            >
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
              placeholder="Country or city"
              className="mt-0.5 w-full bg-transparent text-[1rem] text-ink outline-none placeholder:text-ink-50/70"
            />
          </div>
        </div>

        <div className="hidden w-px shrink-0 self-stretch bg-rule sm:block" />

        {/* Visa type */}
        <div className="relative flex items-center px-3 sm:w-[12.5rem] sm:px-4">
          <div className="w-full py-1.5">
            <label
              htmlFor={`${listId}-type`}
              className="field-label block whitespace-nowrap text-ink-50"
            >
              Type of visa
            </label>
            <select
              id={`${listId}-type`}
              value={type}
              onChange={(e) => {
                setType(e.target.value as VisaType);
                setActive(0);
                setOpen(true);
              }}
              className="focus-ring mt-0.5 w-full cursor-pointer appearance-none rounded-sm bg-transparent pr-6 text-[1rem] text-ink outline-none"
            >
              {visaTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <ChevronDown
            size={16}
            aria-hidden
            className="pointer-events-none absolute right-3 bottom-3.5 text-ink-50 sm:right-4"
          />
        </div>

        <button
          type="button"
          onClick={() => go(deduped[active] ?? deduped[0])}
          className="focus-ring press-lift flex shrink-0 items-center justify-center gap-2 rounded-full bg-stamp px-6 py-3.5 text-[0.95rem] font-semibold text-white sm:py-0"
        >
          Search visas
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
            className="absolute top-full right-0 left-0 z-40 mt-2 overflow-hidden rounded-2xl border border-rule bg-card shadow-[0_28px_60px_-28px_rgba(29,42,51,0.45)]"
          >
            <li className="field-label flex items-center justify-between border-b border-rule px-4 py-2.5 text-ink-50">
              <span>{query.trim() ? "Matches" : "Most requested"}</span>
              <span>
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
            className="absolute top-full right-0 left-0 z-40 mt-2 rounded-2xl border border-rule bg-card px-4 py-5 text-[0.95rem] text-ink-70 shadow-lg"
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
