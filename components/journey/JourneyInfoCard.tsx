"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lock, Unlock, Sparkles } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { journeyCardVariants } from "@/lib/motion";
import type { AccentTone, CareerJourneyMilestone } from "@/types/portfolio";

export interface JourneyInfoCardData {
  id: string;
  year: string;
  category: string;
  title: string;
  summary: string;
  highlights?: string[];
  accent?: AccentTone;
}

export interface JourneyInfoCardProps {
  milestone: JourneyInfoCardData | null;
  className?: string;
}

const accentToBadgeTone: Record<AccentTone, BadgeTone> = {
  lavender: "lavender",
  blue: "blue",
  pink: "pink",
  peach: "peach",
};

/**
 * Floating glass information card preserved for Design System showcase compatibility.
 */
export function JourneyInfoCard({ milestone, className }: JourneyInfoCardProps) {
  const reduceMotion = useReducedMotionSafe();

  return (
    <AnimatePresence mode="wait">
      {milestone && (
        <motion.div
          key={milestone.id}
          variants={reduceMotion ? undefined : journeyCardVariants}
          initial={reduceMotion ? undefined : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
          exit={reduceMotion ? undefined : "exit"}
          className={className}
        >
          <Card surface="glass" padding="md" className="shadow-[var(--shadow-md)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone={accentToBadgeTone[milestone.accent ?? "lavender"]} dot>
                {milestone.category}
              </Badge>
              <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
                {milestone.year}
              </span>
            </div>

            <h3 className="type-h3 mt-3 text-[var(--text-primary)]">
              {milestone.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {milestone.summary}
            </p>

            {milestone.highlights && milestone.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5 border-t border-[var(--border-subtle)] pt-3 text-[13px] text-[var(--text-muted)]">
                {milestone.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export interface CareerJourneyInfoCardProps {
  milestone: CareerJourneyMilestone;
  isLocked: boolean;
  onToggleLock: () => void;
  className?: string;
}

/**
 * Editorial floating information card for the interactive 3D Career Journey Map.
 */
export function CareerJourneyInfoCard({
  milestone,
  isLocked,
  onToggleLock,
  className,
}: CareerJourneyInfoCardProps) {
  const reduceMotion = useReducedMotionSafe();

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={milestone.id}
        role="region"
        aria-live="polite"
        aria-label={`Details for stage ${milestone.phase}: ${milestone.title}`}
        variants={reduceMotion ? undefined : journeyCardVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        exit={reduceMotion ? undefined : "exit"}
        className={className}
      >
        <div className="journey-info-panel">
          <div className="journey-info-top">
            <div className="flex flex-wrap items-center gap-2">
              <span className="journey-info-phase">Stage {milestone.phase}</span>
              {milestone.stateTag === "current" && (
                <Badge tone="lavender" dot size="sm">
                  Current Focus
                </Badge>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleLock}
              aria-pressed={isLocked}
              className={`journey-pin-toggle ${isLocked ? "is-locked" : ""}`}
            >
              {isLocked ? <Lock size={12} aria-hidden="true" /> : <Unlock size={12} aria-hidden="true" />}
              <span>{isLocked ? "Selected" : "Click to lock"}</span>
            </button>
          </div>

          <h3 className="journey-info-title">{milestone.title}</h3>
          <p className="journey-info-subtitle">{milestone.subtitle}</p>
          <p className="journey-info-desc">{milestone.description}</p>

          <ul className="journey-info-details">
            {milestone.details.map((detail) => (
              <li key={detail}>
                <span aria-hidden="true" className="journey-detail-dot" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <div className="journey-info-note">
            <Sparkles size={13} aria-hidden="true" />
            <span>{milestone.editablePrompt}</span>
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}
