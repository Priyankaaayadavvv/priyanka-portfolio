"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SPRING_SPOTLIGHT } from "@/lib/motion";

const finePointerQuery = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(finePointerQuery);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(finePointerQuery).matches;
}

/**
 * Subtle viewport-wide cursor spotlight tinted with the active theme's burgundy accent.
 * Disabled automatically on coarse-pointer (touch) devices and reduced-motion preferences.
 */
export function CursorSpotlight() {
  const reduceMotion = useReducedMotionSafe();
  const hasFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, SPRING_SPOTLIGHT);
  const smoothY = useSpring(mouseY, SPRING_SPOTLIGHT);

  const background = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, var(--spotlight-color), transparent 72%)`;

  useEffect(() => {
    if (reduceMotion || !hasFinePointer) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [mouseX, mouseY, reduceMotion, hasFinePointer]);

  if (!hasFinePointer || reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] transition-opacity duration-500"
      style={{
        background,
        opacity: visible ? 1 : 0,
      }}
    />
  );
}
