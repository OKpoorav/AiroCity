"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Info, X } from "lucide-react";
import { springSheet } from "@/lib/motion";

/**
 * A short status message. It is announced politely rather than trapping
 * focus, because nothing here needs an answer — it reports, then leaves.
 */
export function Toast({
  message,
  onClose,
  duration = 3600,
}: {
  message: string | null;
  onClose: () => void;
  duration?: number;
}) {
  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(id);
  }, [message, duration, onClose]);

  useEffect(() => {
    if (!message) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [message, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[80] flex justify-center px-5"
    >
      <AnimatePresence>
        {message ? (
          <motion.div
            key={message}
            // It arrives from the edge it rests against, and leaves the same way.
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={springSheet}
            className="pointer-events-auto flex max-w-[26rem] items-center gap-3 rounded-full border border-white/10 bg-deep py-2.5 pr-2.5 pl-4 text-white shadow-[0_20px_50px_-20px_rgba(22,36,46,0.8)]"
          >
            <Info size={16} aria-hidden className="shrink-0 text-white/60" />
            <span className="text-[0.9rem] leading-snug">{message}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss"
              className="focus-ring press ml-1 shrink-0 rounded-full p-1.5 text-white/60 transition-colors duration-100 hover:bg-white/10 hover:text-white"
            >
              <X size={15} />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
