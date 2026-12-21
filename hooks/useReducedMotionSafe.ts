"use client";

import { useReducedMotion } from "framer-motion";

/**
 * Always returns a strict boolean so animation props stay consistent across SSR and client renders.
 */
export function useReducedMotionSafe(): boolean {
  return Boolean(useReducedMotion());
}
