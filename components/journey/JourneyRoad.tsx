"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { CareerJourneyMilestone } from "@/types/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

export const JOURNEY_VIEWBOX_WIDTH = 1120;
export const JOURNEY_VIEWBOX_HEIGHT = 520;

export const JOURNEY_ROAD_PATH =
  "M 112 430 C 162 426, 188 272, 274 266 C 356 260, 374 384, 470 378 C 558 372, 568 196, 658 194 C 740 192, 762 312, 846 306 C 922 300, 938 156, 1002 142";

export const JOURNEY_MOBILE_PATH =
  "M 118 52 C 118 118, 242 132, 242 184 C 242 238, 118 258, 118 316 C 118 372, 242 392, 242 448 C 242 504, 118 524, 118 580 C 118 634, 238 652, 238 708";

export const MOBILE_MILESTONE_COORDS = [
  { x: 118, y: 52 },
  { x: 242, y: 184 },
  { x: 118, y: 316 },
  { x: 242, y: 448 },
  { x: 118, y: 580 },
  { x: 238, y: 708 },
] as const;

export interface JourneyRoadProps {
  milestones: CareerJourneyMilestone[];
  activeIndex: number;
  /** Optional continuous progress (0–1) while cursor moves along the road */
  cursorProgress: number | null;
  onPathMeasure?: (fractions: number[]) => void;
  variant?: "desktop" | "mobile";
}

/**
 * Compute exact SVG path fractions for each milestone using getPointAtLength.
 */
function measureMilestoneFractions(
  pathEl: SVGPathElement,
  points: ReadonlyArray<{ x: number; y: number }>
): number[] {
  const total = pathEl.getTotalLength();
  const samples = 240;
  const sampled: Array<{ len: number; x: number; y: number }> = [];

  for (let i = 0; i <= samples; i++) {
    const len = (total * i) / samples;
    const pt = pathEl.getPointAtLength(len);
    sampled.push({ len, x: pt.x, y: pt.y });
  }

  return points.map((target) => {
    let bestLen = 0;
    let bestDist = Infinity;
    for (const s of sampled) {
      const dx = s.x - target.x;
      const dy = s.y - target.y;
      const d = dx * dx + dy * dy;
      if (d < bestDist) {
        bestDist = d;
        bestLen = s.len;
      }
    }
    return total > 0 ? bestLen / total : 0;
  });
}

/**
 * Layered editorial 3D winding SVG road with route progression,
 * elevation contour depth, and smooth animated travelling indicator.
 */
export function JourneyRoad({
  milestones,
  activeIndex,
  cursorProgress,
  onPathMeasure,
  variant = "desktop",
}: JourneyRoadProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const isMobile = variant === "mobile";

  const viewBox = isMobile
    ? "0 0 360 760"
    : `0 0 ${JOURNEY_VIEWBOX_WIDTH} ${JOURNEY_VIEWBOX_HEIGHT}`;
  const roadPath = isMobile ? JOURNEY_MOBILE_PATH : JOURNEY_ROAD_PATH;

  const [fractions, setFractions] = useState<number[]>(() =>
    milestones.map((m, idx) =>
      isMobile ? idx / Math.max(1, milestones.length - 1) : m.pathFraction
    )
  );
  const [travelPos, setTravelPos] = useState<{ x: number; y: number }>(() =>
    isMobile
      ? { x: MOBILE_MILESTONE_COORDS[0].x, y: MOBILE_MILESTONE_COORDS[0].y }
      : { x: milestones[0]?.x ?? 112, y: milestones[0]?.y ?? 430 }
  );

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const coords = isMobile
      ? MOBILE_MILESTONE_COORDS.slice(0, milestones.length)
      : milestones.map((m) => ({ x: m.x, y: m.y }));
    const measured = measureMilestoneFractions(el, coords);
    setFractions(measured);
    onPathMeasure?.(measured);
  }, [isMobile, milestones, onPathMeasure]);

  const targetFraction =
    cursorProgress !== null
      ? Math.max(0, Math.min(1, cursorProgress))
      : fractions[activeIndex] ?? 0;

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const total = el.getTotalLength();
    const pt = el.getPointAtLength(total * targetFraction);
    setTravelPos({ x: pt.x, y: pt.y });
  }, [targetFraction]);

  const activeFraction = fractions[activeIndex] ?? 0;

  return (
    <svg
      viewBox={viewBox}
      className={isMobile ? "journey-road-svg is-mobile" : "journey-road-svg"}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`journey-route-${variant}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent-secondary)" />
          <stop offset="100%" stopColor="var(--accent-primary)" />
        </linearGradient>

        <radialGradient id={`journey-glow-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.42" />
          <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
        </radialGradient>

        <filter id={`road-shadow-${variant}`} x="-12%" y="-18%" width="124%" height="145%">
          <feDropShadow
            dx="0"
            dy={isMobile ? "8" : "22"}
            stdDeviation={isMobile ? "6" : "14"}
            floodColor="#171316"
            floodOpacity="0.16"
          />
        </filter>
      </defs>

      {/* Subtle architectural topographic contour ellipses for 3D depth */}
      {!isMobile && (
        <g className="journey-contours" opacity="0.55">
          <ellipse cx="274" cy="288" rx="126" ry="44" />
          <ellipse cx="274" cy="288" rx="82" ry="28" />
          <ellipse cx="658" cy="216" rx="138" ry="46" />
          <ellipse cx="658" cy="216" rx="90" ry="30" />
          <ellipse cx="1002" cy="166" rx="108" ry="38" />
          <ellipse cx="1002" cy="166" rx="66" ry="22" />
          <ellipse cx="470" cy="400" rx="116" ry="36" />
          <ellipse cx="846" cy="326" rx="104" ry="34" />
        </g>
      )}

      {/* Grounded extruded road depth shadow */}
      <path
        d={roadPath}
        className="journey-road-extrusion"
        transform={isMobile ? "translate(0, 6)" : "translate(0, 14)"}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Outer road shoulder / border bevel */}
      <path
        d={roadPath}
        className="journey-road-shoulder"
        filter={`url(#road-shadow-${variant})`}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner ivory/plum asphalt roadbed */}
      <path
        d={roadPath}
        className="journey-road-surface-path"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Dashed editorial center line */}
      <path
        d={roadPath}
        className="journey-road-centerline"
        fill="none"
        strokeLinecap="round"
      />

      {/* Active burgundy illuminated route progression */}
      <motion.path
        ref={pathRef}
        d={roadPath}
        fill="none"
        stroke={`url(#journey-route-${variant})`}
        strokeWidth={isMobile ? 5 : 7}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : { pathLength: 0.01 }}
        animate={{ pathLength: Math.max(0.015, Math.max(activeFraction, targetFraction * 0.999)) }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: cursorProgress !== null ? 0.22 : 0.72, ease: EASE_EDITORIAL }
        }
        className="journey-road-active-line"
      />

      {/* Subtle depth connector shadow beneath each milestone */}
      {!isMobile &&
        milestones.map((m) => (
          <ellipse
            key={`${m.id}-shadow`}
            cx={m.x}
            cy={m.y + 18}
            rx="16"
            ry="5"
            className="journey-marker-ground-shadow"
          />
        ))}

      {/* Smooth travelling indicator following the exact road curve */}
      <g
        style={{
          transform: `translate(${travelPos.x}px, ${travelPos.y}px)`,
          transition: reduceMotion
            ? "none"
            : cursorProgress !== null
              ? "transform 90ms linear"
              : "transform 680ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <circle r={isMobile ? 16 : 22} fill={`url(#journey-glow-${variant})`} />
        <circle
          r={isMobile ? 6.5 : 8}
          className="journey-traveller-core"
          stroke="var(--bg-surface)"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}
