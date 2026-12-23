"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const fineQuery = "(hover: hover) and (pointer: fine)";

function subscribeFine(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const m = window.matchMedia(fineQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/**
 * Luminous cursor-following chromatic radial spotlight across the viewport.
 */
export function CursorGlow() {
  const reduceMotion = useReducedMotionSafe();
  const fine = useSyncExternalStore(
    subscribeFine,
    () => (typeof window !== "undefined" ? window.matchMedia(fineQuery).matches : false),
    () => false
  );
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 140, damping: 26, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 140, damping: 26, mass: 0.7 });

  const bg = useMotionTemplate`radial-gradient(460px circle at ${sx}px ${sy}px, var(--spotlight-color), var(--spotlight-card) 26%, transparent 68%)`;

  useEffect(() => {
    if (!fine || reduceMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, reduceMotion, x, y]);

  if (!fine || reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="cursor-glow-layer"
      style={{ background: bg, opacity: visible ? 1 : 0 }}
    />
  );
}
