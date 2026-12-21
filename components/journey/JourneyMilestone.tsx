"use client";

import { motion } from "framer-motion";
import { Code2, Compass, Layers, Lock, Target, Trophy, Users } from "lucide-react";
import type { CareerJourneyMilestone } from "@/types/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ICONS = {
  compass: Compass,
  code: Code2,
  layers: Layers,
  trophy: Trophy,
  users: Users,
  target: Target,
} as const;

export interface JourneyMilestoneProps {
  milestone: CareerJourneyMilestone;
  index: number;
  isActive: boolean;
  isPassed: boolean;
  isLocked: boolean;
  positionStyle: { left: string; top: string };
  labelPosition?: "above" | "below" | "left" | "right";
  onHover: () => void;
  onSelect: () => void;
  variant?: "desktop" | "mobile";
}

/**
 * Interactive accessible milestone beacon anchored directly along the winding 3D road.
 */
export function JourneyMilestone({
  milestone,
  index,
  isActive,
  isPassed,
  isLocked,
  positionStyle,
  labelPosition = "below",
  onHover,
  onSelect,
  variant = "desktop",
}: JourneyMilestoneProps) {
  const reduceMotion = useReducedMotionSafe();
  const Icon = ICONS[milestone.icon];
  const isMobile = variant === "mobile";

  return (
    <motion.button
      type="button"
      data-milestone-index={index}
      style={positionStyle}
      onMouseEnter={isMobile ? undefined : onHover}
      onFocus={onHover}
      onClick={onSelect}
      aria-pressed={isLocked}
      aria-current={isActive ? "step" : undefined}
      aria-label={`Stage ${milestone.phase}: ${milestone.title}. ${milestone.subtitle}${isLocked ? " (selected)" : ""}`}
      whileHover={reduceMotion ? undefined : { scale: 1.07 }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      transition={SPRING_TILT}
      className={cn(
        "journey-milestone-node",
        isMobile && "is-mobile",
        isActive && "is-active",
        isPassed && "is-passed",
        isLocked && "is-locked",
        `label-${labelPosition}`
      )}
    >
      {/* Expanding halo ring on active/locked state */}
      {(isActive || isLocked) && (
        <span aria-hidden="true" className="journey-milestone-halo" />
      )}

      {/* Beacon core */}
      <span className="journey-milestone-core" aria-hidden="true">
        <Icon size={isMobile ? 14 : 16} />
      </span>

      {/* Phase & label tag */}
      <span className="journey-milestone-label">
        <span className="journey-milestone-meta">
          <span className="journey-milestone-phase">{milestone.phase}</span>
          {isLocked && <Lock size={10} aria-hidden="true" />}
        </span>
        <span className="journey-milestone-title">{milestone.title}</span>
      </span>
    </motion.button>
  );
}
