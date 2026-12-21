"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_SMOOTH } from "@/lib/motion";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  once?: boolean;
}

/**
 * Scroll-triggered entrance wrapper that respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  distance = 20,
  once = true,
}: RevealProps) {
  const reduceMotion = useReducedMotionSafe();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}
