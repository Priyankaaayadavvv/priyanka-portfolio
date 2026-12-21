"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

export interface KineticHeadingProps {
  children: ReactNode;
  direction?: "left" | "right";
  distance?: number;
  className?: string;
}

/**
 * Subtle scroll-linked horizontal kinetic typography drift for selected display headings.
 */
export function KineticHeading({
  children,
  direction = "right",
  distance = 28,
  className,
}: KineticHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const shift = direction === "right" ? [0, distance] : [distance, 0];
  const x = useTransform(scrollYProgress, [0, 1], shift);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div style={{ x }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
