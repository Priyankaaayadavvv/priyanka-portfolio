"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

/**
 * Subtle curtain-inspired depth transition wrapper for major sections.
 * Restrained single-axis settle + soft top reveal so effects never compete.
 */
export function StageSectionFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotionSafe();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`stage-depth-frame ${className}`}
      initial={{ opacity: 0.92, y: 18, rotateX: 1.8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
      style={{ transformPerspective: 1400, transformOrigin: "center top" }}
    >
      {children}
    </motion.div>
  );
}
