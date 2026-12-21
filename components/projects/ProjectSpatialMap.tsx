"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Network } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  mindcode: { x: 185, y: 118 },
  ecotrack: { x: 480, y: 92 },
  grocerystockmanager: { x: 760, y: 158 },
  growthtrack: { x: 265, y: 294 },
  marg: { x: 612, y: 288 },
};

const LINKS = [
  { from: "mindcode", to: "ecotrack", label: "AI APIs" },
  { from: "mindcode", to: "growthtrack", label: "Assessment" },
  { from: "ecotrack", to: "grocerystockmanager", label: "React Web" },
  { from: "growthtrack", to: "marg", label: "Hackathons" },
  { from: "mindcode", to: "marg", label: "Algorithms" },
] as const;

export interface ProjectSpatialMapProps {
  projects: Project[];
  onInspect: (project: Project) => void;
}

/**
 * Interactive 3D Spatial Project Map connecting all 5 projects via shared technical themes.
 * Hover reveals quick info; click focuses and offers a portal launch into the detail modal.
 */
export function ProjectSpatialMap({ projects, onInspect }: ProjectSpatialMapProps) {
  const reduceMotion = useReducedMotionSafe();
  const [focusId, setFocusId] = useState<string>(projects[0]?.id ?? "mindcode");
  const focused = projects.find((p) => p.id === focusId) ?? projects[0];

  return (
    <div className="spatial-map-shell">
      <div className="spatial-map-stage" aria-label="Interactive 3D Spatial Project Map">
        <svg viewBox="0 0 920 390" className="spatial-map-svg" aria-hidden="true">
          {/* Depth coordinate grid */}
          <g className="spatial-grid" opacity="0.35">
            <line x1="60" y1="100" x2="860" y2="100" />
            <line x1="60" y1="195" x2="860" y2="195" />
            <line x1="60" y1="290" x2="860" y2="290" />
            <line x1="200" y1="40" x2="200" y2="350" />
            <line x1="460" y1="40" x2="460" y2="350" />
            <line x1="720" y1="40" x2="720" y2="350" />
          </g>

          {/* Animated relationship edges */}
          {LINKS.map((link) => {
            const a = NODE_POSITIONS[link.from];
            const b = NODE_POSITIONS[link.to];
            if (!a || !b) return null;
            const active = focusId === link.from || focusId === link.to;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            return (
              <g key={`${link.from}-${link.to}`}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={cn("spatial-edge", active && "is-active")}
                />
                {active && !reduceMotion && (
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className="spatial-edge-pulse"
                  />
                )}
                <g transform={`translate(${mx}, ${my - 8})`}>
                  <rect x="-34" y="-9" width="68" height="17" rx="8" className="spatial-edge-pill" />
                  <text textAnchor="middle" y="3" className="spatial-edge-label">
                    {link.label}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Spatial Project Nodes */}
        {projects.map((project, idx) => {
          const pos = NODE_POSITIONS[project.id] ?? { x: 180 + idx * 140, y: 195 };
          const active = project.id === focusId;
          return (
            <motion.button
              key={project.id}
              type="button"
              onMouseEnter={() => setFocusId(project.id)}
              onFocus={() => setFocusId(project.id)}
              onClick={() => {
                setFocusId(project.id);
                onInspect(project);
              }}
              style={{
                left: `${(pos.x / 920) * 100}%`,
                top: `${(pos.y / 390) * 100}%`,
              }}
              whileHover={reduceMotion ? undefined : { scale: 1.07 }}
              className={cn(
                "spatial-node-btn",
                `u-accent-${project.universeAccent ?? "violet"}`,
                active && "is-active"
              )}
              aria-label={`Inspect ${project.title} on spatial map`}
            >
              <span className="spatial-node-pin" aria-hidden="true">0{idx + 1}</span>
              <span className="spatial-node-copy">
                <strong>{project.title}</strong>
                <small>{project.shortLabel}</small>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Quick Preview Readout */}
      <div className={cn("spatial-readout", `u-accent-${focused.universeAccent ?? "violet"}`)}>
        <div className="spatial-readout-info">
          <span className="spatial-readout-kicker">
            <Network size={13} aria-hidden="true" />
            Spatial Node
          </span>
          <h3>{focused.title}</h3>
          <p>{focused.description}</p>
          <div className="tags mt-2">
            {focused.tags.map((t) => (
              <Badge key={t} tone={focused.accent} size="sm">{t}</Badge>
            ))}
          </div>
        </div>
        <div className="orbital-focus-actions">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onInspect(focused)}
            leftIcon={<Eye size={14} />}
          >
            Open Portal
          </Button>
          {focused.liveUrl && focused.liveStatus === "verified" && (
            <Button
              variant="secondary"
              size="sm"
              href={focused.liveUrl}
              target="_blank"
              rightIcon={<ArrowUpRight size={14} />}
            >
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
