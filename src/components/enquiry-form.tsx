"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { destinations } from "@/lib/destinations";
import { haptic } from "@/lib/haptics";
import { springSnappy, springUI } from "@/lib/motion";
import { SelectField, TextArea, TextField } from "./field";

/* Options carried over from airocity.in's own registration form. */
const salutations = ["Mr.", "Mrs.", "Ms.", "Dr."] as const;
const firmTypes = ["Travel agent", "Corporate"] as const;
const visaCategories = ["Tourist", "Business"] as const;
const hearingSources = [
  "----Select----",
  "Active travel agents",
  "Agency",
  "Facebook",
  "Google",
  "GTX Network",
  "Instagram",
  "Proposal",
  "Reference",
  "Tripsgateway",
  "Walk In",
  "Website",
  "Website B2B",
] as const;

const destinationOptions = [
  "----Select destination----",
  ...destinations.map((d) => d.country),
  "Somewhere else",
];

type Mode = "visa" | "partner";
type Errors = Record<string, string | undefined>;

const modes: { id: Mode; label: string; blurb: string }[] = [
  {
    id: "visa",
    label: "Visa enquiry",
    blurb: "Get a quote and the processing time for a specific route.",
  },
  {
    id: "partner",
    label: "Partner account",
    blurb: "Open a B2B account for your agency or corporate travel desk.",
  },
];

const phoneLooksValid = (v: string) => v.replace(/\D/g, "").length >= 10;
const emailLooksValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function EnquiryForm({
  initialMode = "visa",
  initialDestination,
}: {
  initialMode?: Mode;
  /** Country name, arriving from a destination card's "Start this visa". */
  initialDestination?: string;
}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [values, setValues] = useState<Record<string, string>>({
    salutation: "Mr.",
    firmType: "Travel agent",
    category: "Tourist",
    destination:
      initialDestination && destinationOptions.includes(initialDestination)
        ? initialDestination
        : destinationOptions[0],
    source: hearingSources[0],
    travellers: "1",
  });
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const set = (key: string) => (v: string) => {
    setValues((prev) => ({ ...prev, [key]: v }));
    if (touched[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!values.name?.trim()) e.name = "Tell us who we should reply to.";
    if (!values.phone?.trim()) e.phone = "Enter a number we can call.";
    else if (!phoneLooksValid(values.phone))
      e.phone = "That number is too short — include the area or mobile code.";
    if (!values.email?.trim()) e.email = "Enter an email for the quote.";
    else if (!emailLooksValid(values.email))
      e.email = "That address is missing an @ or a domain.";
    if (!values.location?.trim()) e.location = "Which city are you in?";

    if (mode === "partner") {
      if (!values.firmName?.trim())
        e.firmName = "Enter the registered name of the firm.";
    } else {
      if (!values.destination || values.destination === destinationOptions[0])
        e.destination = "Pick where the traveller is going.";
    }

    if (!accepted) e.terms = "Please accept the terms to send this.";
    return e;
  };

  const blur = (field: string) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate()[field] }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    setTouched(
      Object.fromEntries(Object.keys(found).map((k) => [k, true])) as Record<
        string,
        boolean
      >,
    );
    if (Object.keys(found).length) {
      haptic("error");
      document
        .querySelector('[aria-invalid="true"]')
        ?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    setBusy(true);
    setFormError(null);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, ...values }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "We couldn't send that.");
      haptic("success");
      setSent(true);
    } catch (err) {
      haptic("error");
      setFormError(
        err instanceof Error
          ? err.message
          : "We couldn't reach the server. Try again, or call +91 90845 97345.",
      );
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springUI}
        className="rounded-2xl border border-rule bg-paper p-8 text-center"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
          <CheckCircle2 size={26} aria-hidden />
        </span>
        <h2 className="display tt-md mt-5 text-[1.7rem] text-ink">
          Enquiry sent.
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-[0.98rem] leading-relaxed text-ink-70">
          Our team replies within one working day. If it&apos;s urgent, call the
          desk on +91 90845 97345 — someone answers 24×7.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href="tel:+919084597345"
            className="focus-ring press-lift rounded-full bg-stamp px-6 py-3 text-[0.95rem] font-semibold text-white"
          >
            Call the desk
          </a>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setAccepted(false);
              setTouched({});
            }}
            className="focus-ring press-lift rounded-full border border-brand/30 px-6 py-3 text-[0.95rem] font-semibold text-brand"
          >
            Send another
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {/* One selection moving between two tabs, not two that blink */}
      <div>
        <div
          role="tablist"
          aria-label="What is this enquiry about"
          className="flex gap-2 rounded-full border border-rule bg-paper p-1.5"
        >
          {modes.map((m) => {
            const selected = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(m.id)}
                className={`focus-ring press relative flex-1 rounded-full px-4 py-2.5 text-[0.92rem] font-semibold transition-colors ${
                  selected ? "text-white" : "text-ink-70 hover:text-ink"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="enquiry-tab"
                    transition={springUI}
                    className="absolute inset-0 rounded-full bg-brand"
                  />
                ) : null}
                <span className="relative">{m.label}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-[0.9rem] text-ink-50">
          {modes.find((m) => m.id === mode)!.blurb}
        </p>
      </div>

      {/* Who you are */}
      <fieldset className="space-y-5">
        <legend className="field-label text-ink-50">Contact person</legend>

        <div className="grid gap-4 sm:grid-cols-[7rem_1fr]">
          <SelectField
            label="Salutation"
            options={salutations}
            value={values.salutation}
            onChange={(e) => set("salutation")(e.target.value)}
          />
          <TextField
            label="Full name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={values.name ?? ""}
            onChange={(e) => set("name")(e.target.value)}
            onBlur={() => blur("name")}
            error={touched.name ? errors.name : undefined}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Contact no"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={values.phone ?? ""}
            onChange={(e) => set("phone")(e.target.value)}
            onBlur={() => blur("phone")}
            error={touched.phone ? errors.phone : undefined}
          />
          <TextField
            label="Contact email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@youragency.com"
            value={values.email ?? ""}
            onChange={(e) => set("email")(e.target.value)}
            onBlur={() => blur("email")}
            error={touched.email ? errors.email : undefined}
          />
        </div>

        <TextField
          label="Location"
          name="location"
          autoComplete="address-level2"
          placeholder="City"
          value={values.location ?? ""}
          onChange={(e) => set("location")(e.target.value)}
          onBlur={() => blur("location")}
          error={touched.location ? errors.location : undefined}
        />
      </fieldset>

      {/* What you need — the fields swap with the tab above them */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.fieldset
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={springSnappy}
          className="space-y-5 border-t border-rule pt-6"
        >
          <legend className="field-label text-ink-50">
            {mode === "partner" ? "Firm details" : "Visa details"}
          </legend>

          {mode === "partner" ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  label="Firm type"
                  options={firmTypes}
                  value={values.firmType}
                  onChange={(e) => set("firmType")(e.target.value)}
                />
                <TextField
                  label="Firm name"
                  name="firmName"
                  autoComplete="organization"
                  placeholder="Registered name"
                  value={values.firmName ?? ""}
                  onChange={(e) => set("firmName")(e.target.value)}
                  onBlur={() => blur("firmName")}
                  error={touched.firmName ? errors.firmName : undefined}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  label="GST number"
                  name="gst"
                  optional
                  placeholder="22AAAAA0000A1Z5"
                  value={values.gst ?? ""}
                  onChange={(e) => set("gst")(e.target.value)}
                />
                <TextField
                  label="PAN"
                  name="pan"
                  optional
                  placeholder="AAAAA0000A"
                  value={values.pan ?? ""}
                  onChange={(e) => set("pan")(e.target.value)}
                />
              </div>
              <SelectField
                label="How did you hear about us"
                options={hearingSources}
                value={values.source}
                onChange={(e) => set("source")(e.target.value)}
              />
            </>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  label="Destination"
                  options={destinationOptions}
                  value={values.destination}
                  onChange={(e) => set("destination")(e.target.value)}
                  onBlur={() => blur("destination")}
                  error={touched.destination ? errors.destination : undefined}
                />
                <SelectField
                  label="Visa category"
                  options={visaCategories}
                  value={values.category}
                  onChange={(e) => set("category")(e.target.value)}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <TextField
                  label="Travellers"
                  name="travellers"
                  type="number"
                  min={1}
                  value={values.travellers}
                  onChange={(e) => set("travellers")(e.target.value)}
                />
                <TextField
                  label="Length of stay"
                  name="stay"
                  optional
                  placeholder="e.g. 10 days"
                  value={values.stay ?? ""}
                  onChange={(e) => set("stay")(e.target.value)}
                />
                <TextField
                  label="Travel date"
                  name="travelDate"
                  type="date"
                  optional
                  value={values.travelDate ?? ""}
                  onChange={(e) => set("travelDate")(e.target.value)}
                />
              </div>
              <TextField
                label="Agency name"
                name="firmName"
                optional
                autoComplete="organization"
                placeholder="If you're filing for a client"
                value={values.firmName ?? ""}
                onChange={(e) => set("firmName")(e.target.value)}
              />
            </>
          )}

          <TextArea
            label="Anything else"
            name="message"
            optional
            placeholder={
              mode === "partner"
                ? "Roughly how many files a month, and which destinations?"
                : "Documents in hand, past refusals, dates that can't move…"
            }
            value={values.message ?? ""}
            onChange={(e) => set("message")(e.target.value)}
          />
        </motion.fieldset>
      </AnimatePresence>

      <div className="border-t border-rule pt-6">
        <label className="flex cursor-pointer items-start gap-3 text-[0.92rem] leading-relaxed text-ink-70">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => {
              setAccepted(e.target.checked);
              setErrors((p) => ({ ...p, terms: undefined }));
            }}
            aria-invalid={!!(touched.terms && errors.terms)}
            className="focus-ring mt-0.5 h-4 w-4 shrink-0 rounded border-rule accent-[#405868]"
          />
          I accept the terms &amp; conditions, and agree that Airocity may
          contact me about this enquiry.
        </label>
        {touched.terms && errors.terms ? (
          <p role="alert" className="mt-2 flex items-start gap-1.5 text-[0.85rem] text-stamp">
            <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden />
            {errors.terms}
          </p>
        ) : null}
      </div>

      <AnimatePresence initial={false}>
        {formError ? (
          <motion.div
            key="form-error"
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={springSnappy}
            className="overflow-hidden"
          >
            <p className="flex items-start gap-2 rounded-xl border border-stamp/30 bg-stamp/6 px-3.5 py-3 text-[0.9rem] text-stamp">
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />
              {formError}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="submit"
        disabled={busy}
        className="focus-ring press-lift flex w-full items-center justify-center gap-2 rounded-full bg-stamp px-6 py-4 text-[0.98rem] font-semibold text-white disabled:opacity-70"
      >
        {busy ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            <Send size={17} aria-hidden />
            {mode === "partner" ? "Request partner account" : "Send visa enquiry"}
          </>
        )}
      </button>
    </form>
  );
}
