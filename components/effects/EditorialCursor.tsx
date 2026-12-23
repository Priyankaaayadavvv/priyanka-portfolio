"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const finePointerQuery = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(finePointerQuery);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

/**
 * Precision editorial custom cursor inspired by high-craft studio portfolios.
 * Renders a crisp dot + trailing hairline ring that morphs into a pill label
 * ("VIEW", "OPEN", "DRAG", "COPY") over interactive elements. Desktop only.
 */
export function EditorialCursor() {
  const reduceMotion = useReducedMotionSafe();
  const hasFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    () => (typeof window !== "undefined" ? window.matchMedia(finePointerQuery).matches : false),
    () => false
  );

  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const rx = useSpring(mx, { stiffness: 320, damping: 28, mass: 0.45 });
  const ry = useSpring(my, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!hasFinePointer || reduceMotion) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.getAttribute("data-cursor"));
        setHovering(true);
      } else if (target?.closest("a, button, [role='tab'], [role='button']")) {
        setLabel(null);
        setHovering(true);
      } else {
        setLabel(null);
        setHovering(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [hasFinePointer, reduceMotion, mx, my]);

  if (!hasFinePointer || reduceMotion) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="ed-cursor-dot"
        style={{ x: mx, y: my, opacity: visible && !label ? 1 : 0 }}
      />
      <motion.div
        aria-hidden="true"
        className={`ed-cursor-ring ${hovering ? "is-hover" : ""} ${label ? "has-label" : ""}`}
        style={{ x: rx, y: ry, opacity: visible ? 1 : 0 }}
      >
        {label && <span>{label}</span>}
      </motion.div>
    </>
  );
}
