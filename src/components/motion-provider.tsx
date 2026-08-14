"use client";

import { MotionConfig } from "motion/react";

/**
 * `reducedMotion="user"` lets every component declare one set of animations.
 * When the user asks for reduced motion, Motion drops the transforms — the
 * travelling, scaling and rotating — and keeps the opacity change, which is
 * the gentler equivalent rather than no feedback at all.
 *
 * Doing it here rather than branching per component also keeps the server and
 * client markup identical, since the preference is only known on the client.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
