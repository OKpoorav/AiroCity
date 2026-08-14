"use client";

import { useId } from "react";
import { AlertCircle, ChevronDown } from "lucide-react";

const base =
  "w-full rounded-xl border bg-paper px-3.5 py-3 text-[0.98rem] text-ink outline-none transition-colors duration-150 placeholder:text-ink-50/70";

function shell(invalid: boolean) {
  return `${base} ${
    invalid
      ? "border-stamp focus:border-stamp"
      : "border-rule hover:border-brand/40 focus:border-brand"
  }`;
}

/** Inline error, stated as what happened and what to do about it. */
function Error({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-[0.85rem] text-stamp"
    >
      <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

type Common = {
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
};

export function TextField({
  label,
  error,
  hint,
  optional,
  className = "",
  ...props
}: Common & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label block text-ink-70">
        {label}
        {optional ? <span className="text-ink-50"> · optional</span> : null}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className={`mt-2 ${shell(!!error)}`}
        {...props}
      />
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.85rem] text-ink-50">
          {hint}
        </p>
      ) : null}
      <Error id={`${id}-err`} message={error} />
    </div>
  );
}

export function SelectField({
  label,
  error,
  optional,
  options,
  className = "",
  ...props
}: Common & {
  options: readonly string[];
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label block text-ink-70">
        {label}
        {optional ? <span className="text-ink-50"> · optional</span> : null}
      </label>
      <div className="relative mt-2">
        <select
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`${shell(!!error)} cursor-pointer appearance-none pr-10`}
          {...props}
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-50"
        />
      </div>
      <Error id={`${id}-err`} message={error} />
    </div>
  );
}

export function TextArea({
  label,
  error,
  optional,
  className = "",
  ...props
}: Common & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label block text-ink-70">
        {label}
        {optional ? <span className="text-ink-50"> · optional</span> : null}
      </label>
      <textarea
        id={id}
        rows={4}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`mt-2 ${shell(!!error)} resize-y`}
        {...props}
      />
      <Error id={`${id}-err`} message={error} />
    </div>
  );
}
