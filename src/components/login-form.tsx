"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { haptic } from "@/lib/haptics";
import { springSnappy } from "@/lib/motion";
import { TextField } from "./field";

type Errors = { email?: string; password?: string };

const emailLooksValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reveal, setReveal] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const validate = (next?: { email?: string; password?: string }): Errors => {
    const e: Errors = {};
    const em = next?.email ?? email;
    const pw = next?.password ?? password;
    if (!em.trim()) e.email = "Enter the email your partner account uses.";
    else if (!emailLooksValid(em))
      e.email = "That address is missing an @ or a domain.";
    if (!pw) e.password = "Enter your password.";
    else if (pw.length < 6) e.password = "Passwords are at least 6 characters.";
    return e;
  };

  // Validate the field the moment it loses focus, not only on submit.
  const blur = (field: keyof Errors) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const found = validate();
    setErrors((prev) => ({ ...prev, [field]: found[field] }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    setTouched({ email: true, password: true });
    if (Object.keys(found).length) {
      haptic("error");
      return;
    }

    setBusy(true);
    setFormError(null);
    try {
      const res = await fetch("/api/b2b-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Sign in failed.");
      haptic("success");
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

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <TextField
        label="Work email"
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        placeholder="you@youragency.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (touched.email) setErrors((p) => ({ ...p, email: undefined }));
        }}
        onBlur={() => blur("email")}
        error={touched.email ? errors.email : undefined}
      />

      <div>
        <div className="relative">
          <TextField
            label="Password"
            type={reveal ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (touched.password)
                setErrors((p) => ({ ...p, password: undefined }));
            }}
            onBlur={() => blur("password")}
            error={touched.password ? errors.password : undefined}
            className="[&_input]:pr-12"
          />
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? "Hide password" : "Show password"}
            className="focus-ring press absolute top-[2.35rem] right-3 rounded-md p-1.5 text-ink-50 transition-colors hover:text-ink"
          >
            {reveal ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-[0.9rem] text-ink-70">
            <input
              type="checkbox"
              name="remember"
              defaultChecked
              className="focus-ring h-4 w-4 rounded border-rule accent-[#405868]"
            />
            Keep me signed in
          </label>
          <Link
            href="/enquire?about=password"
            className="focus-ring rounded-sm text-[0.9rem] font-medium text-brand transition-colors hover:text-ink"
          >
            Forgot password?
          </Link>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {formError ? (
          <motion.p
            key="form-error"
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={springSnappy}
            className="overflow-hidden"
          >
            <span className="flex items-start gap-2 rounded-xl border border-stamp/30 bg-stamp/6 px-3.5 py-3 text-[0.9rem] text-stamp">
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />
              {formError}
            </span>
          </motion.p>
        ) : null}
      </AnimatePresence>

      <button
        type="submit"
        disabled={busy}
        className="focus-ring press-lift flex w-full items-center justify-center gap-2 rounded-full bg-stamp px-6 py-3.5 text-[0.98rem] font-semibold text-white disabled:opacity-70"
      >
        {busy ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden />
            Signing in…
          </>
        ) : (
          <>
            <LogIn size={17} aria-hidden />
            Sign in
          </>
        )}
      </button>

      <p className="text-center text-[0.92rem] text-ink-70">
        No partner account yet?{" "}
        <Link
          href="/enquire?type=partner"
          className="focus-ring rounded-sm font-semibold text-brand hover:text-ink"
        >
          Request one
        </Link>
      </p>
    </form>
  );
}
