"use client";

import { ChevronLeft, ChevronRight, Lock, Unlock } from "lucide-react";
import type { CareerJourneyMilestone } from "@/types/portfolio";
import { cn } from "@/lib/utils";

export interface JourneyProgressProps {
  milestones: CareerJourneyMilestone[];
  activeIndex: number;
  lockedIndex: number | null;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleLock: () => void;
}

/**
 * Accessible horizontal route stepper & controls accompanying the 3D Journey Map.
 */
export function JourneyProgress({
  milestones,
  activeIndex,
  lockedIndex,
  onSelect,
  onPrev,
  onNext,
  onToggleLock,
}: JourneyProgressProps) {
  const isLocked = lockedIndex === activeIndex;
  const pct = Math.round(((activeIndex + 1) / milestones.length) * 100);

  return (
    <div className="journey-progress-bar" aria-label="Journey milestone navigation">
      <div className="journey-progress-steps" role="tablist" aria-label="Career journey stages">
        {milestones.map((m, idx) => {
          const active = idx === activeIndex;
          const passed = idx < activeIndex;
          const locked = idx === lockedIndex;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Jump to stage ${m.phase}: ${m.title}`}
              onClick={() => onSelect(idx)}
              className={cn(
                "journey-step-btn",
                active && "is-active",
                passed && "is-passed",
                locked && "is-locked"
              )}
            >
              <span className="journey-step-num">{m.phase}</span>
              <span className="journey-step-name">{m.title}</span>
            </button>
          );
        })}
      </div>

      <div className="journey-progress-meta">
        <div className="journey-route-readout">
          <span className="journey-readout-label">
            Stage {milestones[activeIndex]?.phase} / 0{milestones.length}
          </span>
          <div className="journey-mini-track" aria-hidden="true">
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="journey-controls">
          <button
            type="button"
            className="journey-ctrl-btn"
            onClick={onPrev}
            disabled={activeIndex === 0}
            aria-label="Previous milestone"
            title="Previous milestone"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className={cn("journey-ctrl-btn journey-lock-btn", isLocked && "is-locked")}
            onClick={onToggleLock}
            aria-pressed={isLocked}
            aria-label={isLocked ? "Unlock milestone to resume cursor tracking" : "Lock current milestone"}
            title={isLocked ? "Unlock milestone" : "Lock milestone"}
          >
            {isLocked ? <Lock size={14} /> : <Unlock size={14} />}
            <span className="hidden sm:inline">{isLocked ? "Selected" : "Lock"}</span>
          </button>
          <button
            type="button"
            className="journey-ctrl-btn"
            onClick={onNext}
            disabled={activeIndex === milestones.length - 1}
            aria-label="Next milestone"
            title="Next milestone"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
