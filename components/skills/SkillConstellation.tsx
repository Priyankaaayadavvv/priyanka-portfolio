"use client";

import { Code2, Cpu, LayoutTemplate, Server, Sparkles, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import type { TechnicalSkillCategory } from "@/types/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS = {
  code: Code2,
  cpu: Cpu,
  layout: LayoutTemplate,
  server: Server,
  wrench: Wrench,
  sparkles: Sparkles,
} as const;

const CENTER = { x: 440, y: 205 };

const OUTER_RING_EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 5],
  [5, 4],
  [4, 3],
  [3, 0],
];

export interface SkillConstellationProps {
  categories: TechnicalSkillCategory[];
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

/**
 * Connected orbital skill-network visualization linking all 6 technical categories.
 * Every category label and skill count stays readable; clicking a hub highlights its card & skills.
 */
export function SkillConstellation({
  categories,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: SkillConstellationProps) {
  const reduceMotion = useReducedMotionSafe();
  const focusId = hoveredId ?? selectedId;
  const focusedCategory = categories.find((c) => c.id === focusId) ?? null;

  return (
    <div className="skill-network-frame" aria-label="Interactive connected skill categories diagram">
      <div className="skill-network-stage">
        <svg
          viewBox="0 0 880 410"
          className="skill-network-svg"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="network-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle orbital ellipse guides */}
          <ellipse cx={CENTER.x} cy={CENTER.y} rx="310" ry="152" className="network-orbit-ring" />
          <ellipse cx={CENTER.x} cy={CENTER.y} rx="188" ry="96" className="network-orbit-ring is-inner" />

          {/* Ambient core glow */}
          <circle cx={CENTER.x} cy={CENTER.y} r="118" fill="url(#network-core-glow)" />

          {/* Outer perimeter constellation links */}
          {OUTER_RING_EDGES.map(([a, b]) => {
            const catA = categories[a];
            const catB = categories[b];
            if (!catA || !catB) return null;
            const activeEdge = focusId === catA.id || focusId === catB.id;
            return (
              <line
                key={`${catA.id}-${catB.id}`}
                x1={catA.networkPos.x}
                y1={catA.networkPos.y}
                x2={catB.networkPos.x}
                y2={catB.networkPos.y}
                className={cn("network-perimeter-line", activeEdge && "is-active")}
              />
            );
          })}

          {/* Primary curved spokes from center hub to each category */}
          {categories.map((cat) => {
            const isFocused = focusId === cat.id;
            const isDimmed = focusId !== null && !isFocused;
            const midX = (CENTER.x + cat.networkPos.x) / 2;
            const midY = (CENTER.y + cat.networkPos.y) / 2 + (cat.networkPos.y < CENTER.y ? -18 : 18);
            const d = `M ${CENTER.x} ${CENTER.y} Q ${midX} ${midY} ${cat.networkPos.x} ${cat.networkPos.y}`;

            return (
              <g key={`spoke-${cat.id}`}>
                <motion.path
                  d={d}
                  fill="none"
                  className={cn(
                    "network-spoke-line",
                    isFocused && "is-focused",
                    isDimmed && "is-dimmed"
                  )}
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
                />
                {isFocused && !reduceMotion && (
                  <path d={d} fill="none" className="network-spoke-pulse" />
                )}
              </g>
            );
          })}
        </svg>

        {/* Central Anchor Hub */}
        <div className="network-center-hub" aria-live="polite">
          <span className="network-center-kicker">
            {focusedCategory ? `Category ${focusedCategory.index}` : "Overview"}
          </span>
          <strong className="network-center-title">
            {focusedCategory ? focusedCategory.category : "Tech Stack"}
          </strong>
          <span className="network-center-meta">
            {focusedCategory
              ? `${focusedCategory.skills.length} skills`
              : `${categories.reduce((sum, c) => sum + c.skills.length, 0)} skills · 6 areas`}
          </span>
        </div>

        {/* Category Hub Nodes */}
        {categories.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.icon];
          const isSelected = selectedId === cat.id;
          const isFocused = focusId === cat.id;
          const isDimmed = focusId !== null && !isFocused;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(cat.id)}
              onMouseEnter={() => onHover(cat.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(cat.id)}
              onBlur={() => onHover(null)}
              aria-pressed={isSelected}
              style={{
                left: `${(cat.networkPos.x / 880) * 100}%`,
                top: `${(cat.networkPos.y / 410) * 100}%`,
              }}
              className={cn(
                "network-node-btn",
                isFocused && "is-focused",
                isSelected && "is-selected",
                isDimmed && "is-dimmed"
              )}
            >
              <span className="network-node-icon" aria-hidden="true">
                <Icon size={16} />
              </span>
              <span className="network-node-text">
                <span className="network-node-name">{cat.category}</span>
                <span className="network-node-count">{cat.skills.length} items</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
