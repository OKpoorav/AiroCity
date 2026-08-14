/**
 * Haptics are reserved for the two moments that actually commit something:
 * a form succeeded, or it was rejected. Fired on the same frame as the visual
 * change so the two read as one event, and silently absent where the device
 * or the user's motion preference says no.
 */
export function haptic(kind: "success" | "error") {
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  navigator.vibrate(kind === "success" ? 12 : [10, 60, 10]);
}
