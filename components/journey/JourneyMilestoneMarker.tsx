"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, CircleDot } from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type MilestoneStatus = "completed" | "current" | "upcoming";

export interface JourneyMilestoneMarkerProps {
  label: string;
  year: string;
  status: MilestoneStatus;
  active?: boolean;
  onActivate?: () => void;
  className?: string;
}

const statusRingStyles: Record<MilestoneStatus, string> = {
  completed:
    "border-[var(--milestone-completed)] bg-[var(--accent-lavender-soft)] text-[var(--milestone-completed)]",
  current:
    "border-[var(--milestone-current)] bg-[var(--accent-blue-soft)] text-[var(--milestone-current)] shadow-[0_0_0_6px_var(--milestone-glow)]",
  upcoming:
    "border-[var(--milestone-upcoming)] bg-[var(--bg-surface)] text-[var(--text-muted)]",
};

/**
 * Reusable milestone marker foundation for the upcoming 3D winding-road journey map.
 * Supports hover/focus on desktop and tap activation on touch devices.
 */
export function JourneyMilestoneMarker({
  label,
  year,
  status,
  active = false,
  onActivate,
  className,
}: JourneyMilestoneMarkerProps) {
  const reduceMotion = useReducedMotionSafe();

  const Icon =
    status === "completed" ? Check : status === "current" ? Sparkles : CircleDot;

  return (
    <motion.button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      aria-pressed={active}
      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.04 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={SPRING_TILT}
      className={cn(
        "group relative inline-flex cursor-pointer items-center gap-3 rounded-[var(--radius-pill)] border px-3.5 py-2 text-left transition-shadow duration-200",
        "bg-[var(--bg-surface)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-3d-hover)]",
        active
          ? "border-[var(--accent-lavender-strong)] ring-2 ring-[var(--milestone-glow)]"
          : "border-[var(--border-subtle)]",
        className
      )}
    >
      <span
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition-transform duration-200",
          statusRingStyles[status],
          active && "scale-105"
        )}
      >
        <Icon size={14} />
      </span>
      <span className="min-w-0">
        <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          {year}
        </span>
        <span className="block truncate text-[13px] font-medium text-[var(--text-primary)]">
          {label}
        </span>
      </span>
    </motion.button>
  );
}
