"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

export interface SectionConnectorProps {
  label?: string;
}

/**
 * Subtle editorial hairline transition divider linking major sections across the page.
 */
export function SectionConnector({ label }: SectionConnectorProps) {
  const reduceMotion = useReducedMotionSafe();

  return (
    <div className="section-connector" aria-hidden="true">
      <motion.span
        className="section-connector-line"
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      />
      <span className="section-connector-node">
        <span className="section-connector-diamond" />
        {label && <span className="section-connector-label">{label}</span>}
      </span>
      <motion.span
        className="section-connector-line"
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      />
    </div>
  );
}
