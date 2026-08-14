/**
 * Springs, described the way Apple describes them: a damping ratio (how much
 * it overshoots) and a response (how quickly it reaches the target). Motion's
 * `bounce` maps to the first, `duration` to the second.
 *
 * Bounce is spent only where the gesture itself carried momentum. A menu that
 * simply appeared has no momentum to express, so it settles flat.
 */

/** Critically damped. The default for anything that just changes state. */
export const springUI = {
  type: "spring",
  bounce: 0,
  duration: 0.4,
} as const;

/** Same character, quicker response — for small, frequent changes. */
export const springSnappy = {
  type: "spring",
  bounce: 0,
  duration: 0.26,
} as const;

/** Sheets and drawers: slight overshoot, because they are thrown. */
export const springSheet = {
  type: "spring",
  bounce: 0.2,
  duration: 0.32,
} as const;

/** Spring-back after a drag. Carries the release velocity. */
export const springDrag = {
  bounceStiffness: 260,
  bounceDamping: 26,
} as const;

/** Scroll reveals aren't grabbable, so an eased curve is honest here. */
export const easeReveal = [0.16, 1, 0.3, 1] as const;
