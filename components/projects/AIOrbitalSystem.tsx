"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MargNetworkVisual } from "@/components/projects/MargNetworkVisual";
import { GrowthTrackEcosystem } from "@/components/projects/GrowthTrackEcosystem";
import { GroceryStockLogo } from "@/components/projects/GroceryStockLogo";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const ORBIT_SLOTS = [
  { rx: 350, ry: 128, angleDeg: -145, ring: 1, tilt: -8 },
  { rx: 280, ry: 102, angleDeg: -38, ring: 0, tilt: 7 },
  { rx: 380, ry: 142, angleDeg: 28, ring: 1, tilt: -5 },
  { rx: 310, ry: 112, angleDeg: 132, ring: 0, tilt: 6 },
  { rx: 230, ry: 88, angleDeg: 85, ring: 0, tilt: -4 },
] as const;

export interface AIOrbitalSystemProps {
  projects: Project[];
  onInspect: (project: Project) => void;
}

/**
 * AI Orbital Project System:
 * Central glowing 3D energy sphere surrounded by tilted orbital rings and miniature project worlds.
 * Selecting any orbiting satellite smoothly brings it into focus with depth & live preview.
 */
export function AIOrbitalSystem({ projects, onInspect }: AIOrbitalSystemProps) {
  const reduceMotion = useReducedMotionSafe();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeProject = projects[selectedIdx] ?? projects[0];

  return (
    <div className="orbital-system-shell">
      {/* Left/Main 3D Orbital Arena */}
      <div className="orbital-arena" aria-label="AI Orbital Project System">
        <div className="orbital-deep-grid" aria-hidden="true" />

        {/* Tilted Orbital Rings */}
        <div className={cn("orbital-track track-outer", !reduceMotion && "is-animated")} aria-hidden="true" />
        <div className={cn("orbital-track track-mid", !reduceMotion && "is-animated")} aria-hidden="true" />
        <div className={cn("orbital-track track-inner", !reduceMotion && "is-animated")} aria-hidden="true" />

        {/* Central AI Energy Sphere Core */}
        <div className="orbital-core-wrap" aria-hidden="true">
          <div className={cn("orbital-core-halo", !reduceMotion && "is-pulsing")} />
          <div className="orbital-core-shell">
            <div className={cn("orbital-core-ring ring-x", !reduceMotion && "is-spinning")} />
            <div className={cn("orbital-core-ring ring-y", !reduceMotion && "is-spinning")} />
            <div className="orbital-core-sphere">
              <Sparkles size={18} />
              <span>AI Core</span>
            </div>
          </div>
        </div>

        {/* Orbiting Project Satellite Nodes */}
        {projects.map((project, idx) => {
          const slot = ORBIT_SLOTS[idx] ?? ORBIT_SLOTS[0];
          const rad = (slot.angleDeg * Math.PI) / 180;
          const xPct = 50 + Math.cos(rad) * (slot.rx / 10.2);
          const yPct = 50 + Math.sin(rad) * (slot.ry / 3.9);
          const isActive = idx === selectedIdx;

          return (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
              aria-pressed={isActive}
              aria-label={`Focus ${project.title} in orbital system`}
              whileHover={reduceMotion ? undefined : { scale: 1.09, y: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              className={cn(
                "orbital-satellite",
                `u-accent-${project.universeAccent ?? "violet"}`,
                isActive && "is-active"
              )}
            >
              <span className="satellite-trail" aria-hidden="true" />
              <span className="satellite-orb" aria-hidden="true">
                <span>0{idx + 1}</span>
              </span>
              <span className="satellite-label">
                <strong>{project.title}</strong>
                <small>{project.shortLabel}</small>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Focused Project Orbital Portal Preview */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id}
          initial={reduceMotion ? false : { opacity: 0, x: 14, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: -10, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          className={cn("orbital-focus-panel", `u-accent-${activeProject.universeAccent ?? "violet"}`)}
        >
          <div className="orbital-focus-preview">
            {activeProject.visualType === "grocerystock-logo" ? (
              <GroceryStockLogo compact className="is-panel" />
            ) : activeProject.visualType === "growthtrack-ecosystem" ? (
              <GrowthTrackEcosystem compact className="is-panel" />
            ) : activeProject.visualType === "screenshots" && activeProject.screenshots?.[0] ? (
              <Image
                src={activeProject.screenshots[0].src}
                alt={activeProject.screenshots[0].alt}
                width={1440}
                height={900}
                className="orbital-focus-img"
              />
            ) : activeProject.visualType === "marg-network" ? (
              <MargNetworkVisual compact className="is-panel" />
            ) : (
              <div className="universe-placeholder-art">
                <span className="universe-placeholder-monogram">
                  {activeProject.title.slice(0, 2).toUpperCase()}
                </span>
                <span className="universe-placeholder-caption">
                  {activeProject.placeholderTitle ?? "Preview pending"}
                </span>
              </div>
            )}
          </div>

          <div className="orbital-focus-copy">
            <div className="universe-spotlight-top">
              <span className="universe-spotlight-idx">Orbit 0{selectedIdx + 1}</span>
              <Badge tone={activeProject.accent} size="sm" dot>
                {activeProject.shortLabel ?? "Project"}
              </Badge>
            </div>
            <h3>{activeProject.title}</h3>
            <p>{activeProject.description}</p>

            <div className="orbital-focus-actions">
              <Button
                variant="primary"
                size="sm"
                onClick={() => onInspect(activeProject)}
                leftIcon={<Eye size={14} />}
              >
                Enter Portal
              </Button>
              {activeProject.liveUrl && activeProject.liveStatus === "verified" && (
                <Button
                  variant="secondary"
                  size="sm"
                  href={activeProject.liveUrl}
                  target="_blank"
                  rightIcon={<ArrowUpRight size={14} />}
                >
                  Live Demo
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
