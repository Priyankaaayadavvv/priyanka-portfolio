"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Orbit,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MargNetworkVisual } from "@/components/projects/MargNetworkVisual";
import { GrowthTrackEcosystem } from "@/components/projects/GrowthTrackEcosystem";
import { GroceryStockLogo } from "@/components/projects/GroceryStockLogo";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const STEP_DEG = 72; // 360 / 5 projects

function normalizeIndex(raw: number, total: number): number {
  return ((raw % total) + total) % total;
}

export interface ProjectCarousel3DProps {
  projects: Project[];
  onInspect: (project: Project) => void;
}

/**
 * Interactive 360-degree rotating circular 3D project universe.
 * Supports mouse drag with inertia, mobile horizontal swipe, keyboard arrows,
 * Previous/Next controls, click-to-focus cards, and an optional gentle auto-orbit toggle.
 */
export function ProjectCarousel3D({ projects, onInspect }: ProjectCarousel3DProps) {
  const total = projects.length;
  const reduceMotion = useReducedMotionSafe();

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoOrbit, setAutoOrbit] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [radius, setRadius] = useState(390);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; startAngle: number; lastX: number; lastTime: number; velocity: number } | null>(null);
  const draggedDistanceRef = useRef(0);

  const angleTarget = useMotionValue(0);
  const smoothAngle = useSpring(angleTarget, {
    stiffness: 110,
    damping: 22,
    mass: 0.9,
  });

  const ringTransform = useTransform(
    smoothAngle,
    (deg) => `translateZ(-${radius}px) rotateY(${deg}deg)`
  );

  // Responsive cylinder radius so cards stay spacious on desktop and compact on tablet/mobile
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) setRadius(235);
      else if (w < 1024) setRadius(320);
      else setRadius(410);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  // Optional subtle idle rotation (OFF by default)
  useEffect(() => {
    if (!autoOrbit || reduceMotion || dragging) return;
    const timer = window.setInterval(() => {
      const nextStep = Math.round(angleTarget.get() / STEP_DEG) - 1;
      angleTarget.set(nextStep * STEP_DEG);
      setActiveIndex(normalizeIndex(-nextStep, total));
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoOrbit, reduceMotion, dragging, angleTarget, total]);

  function rotateBySteps(deltaSteps: number) {
    const currentStep = Math.round(angleTarget.get() / STEP_DEG);
    const nextStep = currentStep + deltaSteps;
    angleTarget.set(nextStep * STEP_DEG);
    setActiveIndex(normalizeIndex(-nextStep, total));
  }

  function focusIndex(targetIdx: number) {
    const currentStep = Math.round(angleTarget.get() / STEP_DEG);
    const currentIdx = normalizeIndex(-currentStep, total);
    let diff = targetIdx - currentIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    rotateBySteps(-diff);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button, a")) return;
    dragStartRef.current = {
      x: event.clientX,
      startAngle: angleTarget.get(),
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
    };
    draggedDistanceRef.current = 0;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragStartRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    draggedDistanceRef.current = Math.max(draggedDistanceRef.current, Math.abs(dx));

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    drag.velocity = (event.clientX - drag.lastX) / dt;
    drag.lastX = event.clientX;
    drag.lastTime = now;

    angleTarget.set(drag.startAngle + dx * 0.28);
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    const drag = dragStartRef.current;
    if (!drag) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    // Momentum inertia snap to nearest 72° project slot
    const projected = angleTarget.get() + drag.velocity * 95;
    const snappedStep = Math.round(projected / STEP_DEG);
    angleTarget.set(snappedStep * STEP_DEG);
    setActiveIndex(normalizeIndex(-snappedStep, total));

    dragStartRef.current = null;
    setDragging(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      rotateBySteps(1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      rotateBySteps(-1);
    }
  }

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <div
      className="universe-carousel-shell"
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="360-degree rotating project lab"
    >
      {/* Top hint & subtle auto-orbit control */}
      <div className="universe-toolbar">
        <div className="universe-hint">
          <Orbit size={14} aria-hidden="true" />
          <span>Drag or swipe to orbit · Click any panel to focus</span>
        </div>

        <div className="universe-toolbar-actions">
          <button
            type="button"
            className={cn("universe-tool-btn", autoOrbit && "is-active")}
            onClick={() => setAutoOrbit((prev) => !prev)}
            disabled={reduceMotion}
            aria-pressed={autoOrbit}
            title={reduceMotion ? "Disabled by reduced-motion setting" : "Toggle gentle auto-orbit"}
          >
            {autoOrbit ? <Pause size={13} /> : <Play size={13} />}
            <span>{autoOrbit ? "Pause Orbit" : "Gentle Orbit"}</span>
          </button>
        </div>
      </div>

      {/* True 3D Cylinder Carousel Stage */}
      <div
        ref={stageRef}
        className={cn("universe-3d-stage", dragging && "is-dragging")}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {/* Subtle orbital ring floor reflection */}
        <div className="universe-floor-ring" aria-hidden="true" />

        {reduceMotion ? (
          /* Reduced-motion clean single-focus fallback */
          <div className="universe-reduced-row">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => (idx === activeIndex ? onInspect(project) : setActiveIndex(idx))}
                className={cn(
                  "universe-panel-card is-static",
                  `u-accent-${project.universeAccent ?? "violet"}`,
                  idx === activeIndex && "is-front"
                )}
              >
                <div className="universe-panel-preview">
                  <PanelVisual project={project} />
                </div>
                <div className="universe-panel-meta">
                  <span className="universe-panel-num">0{idx + 1}</span>
                  <h3>{project.title}</h3>
                  <p>{project.shortLabel}</p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <motion.div className="universe-3d-ring" style={{ transform: ringTransform }}>
            {projects.map((project, idx) => {
              const cardAngle = idx * STEP_DEG;
              const isFront = idx === activeIndex;
              return (
                <div
                  key={project.id}
                  style={{
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                  }}
                  className={cn(
                    "universe-ring-slot",
                    isFront && "is-front"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (draggedDistanceRef.current > 8) return;
                      if (isFront) onInspect(project);
                      else focusIndex(idx);
                    }}
                    aria-label={
                      isFront
                        ? `Open details for ${project.title}`
                        : `Rotate ${project.title} to front`
                    }
                    className={cn(
                      "universe-panel-card",
                      `u-accent-${project.universeAccent ?? "violet"}`,
                      isFront && "is-front"
                    )}
                  >
                    <span className="universe-card-border" aria-hidden="true" />
                    <span className="universe-card-gloss" aria-hidden="true" />

                    <div className="universe-panel-preview">
                      <PanelVisual project={project} eager={idx === 0} />
                      <span className="universe-floating-num">0{idx + 1}</span>
                      {project.liveStatus === "verified" && (
                        <span className="universe-live-chip">Live</span>
                      )}
                      {project.visualType === "marg-network" && (
                        <span className="universe-live-chip is-concept">Concept</span>
                      )}
                    </div>

                    <div className="universe-panel-meta">
                      <div className="universe-panel-head">
                        <h3>{project.title}</h3>
                        <Sparkles size={13} className="universe-panel-spark" aria-hidden="true" />
                      </div>
                      <p>{project.shortLabel}</p>
                      <div className="universe-panel-tags">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="universe-mini-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Controls & Focused Project Spotlight Readout */}
      <div className="universe-controls-row">
        <button
          type="button"
          className="universe-arrow-btn"
          onClick={() => rotateBySteps(1)}
          aria-label="Previous project"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="universe-dots" role="tablist" aria-label="Select featured project">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => focusIndex(idx)}
              className={cn(
                "universe-dot-btn",
                `u-accent-${p.universeAccent ?? "violet"}`,
                idx === activeIndex && "is-active"
              )}
              aria-label={`Focus ${p.title}`}
            >
              <span className="universe-dot-pip" aria-hidden="true" />
              <span className="universe-dot-name">{p.title}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="universe-arrow-btn"
          onClick={() => rotateBySteps(-1)}
          aria-label="Next project"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Focused Project Quick Inspector Bar */}
      <motion.div
        key={activeProject.id}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={cn("universe-spotlight-bar", `u-accent-${activeProject.universeAccent ?? "violet"}`)}
      >
        <div className="universe-spotlight-copy">
          <div className="universe-spotlight-top">
            <span className="universe-spotlight-idx">0{activeIndex + 1} / 0{total}</span>
            <Badge tone={activeProject.accent} size="sm" dot>
              {activeProject.shortLabel ?? "Project"}
            </Badge>
          </div>
          <h3>{activeProject.title}</h3>
          <p>{activeProject.description}</p>
        </div>

        <div className="universe-spotlight-actions">
          <Button
            variant="primary"
            size="md"
            magnetic
            onClick={() => onInspect(activeProject)}
            leftIcon={<Eye size={15} />}
          >
            Inspect Gallery
          </Button>
          {activeProject.liveUrl && activeProject.liveStatus === "verified" && (
            <Button
              variant="secondary"
              size="md"
              href={activeProject.liveUrl}
              target="_blank"
              rightIcon={<ArrowUpRight size={15} />}
            >
              Live Site
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function PanelVisual({ project, eager = false }: { project: Project; eager?: boolean }) {
  const shot = project.screenshots?.[0];

  if (project.visualType === "grocerystock-logo") {
    return <GroceryStockLogo compact className="is-panel" />;
  }

  if (project.visualType === "growthtrack-ecosystem") {
    return <GrowthTrackEcosystem compact className="is-panel" />;
  }

  if (project.visualType === "marg-network") {
    return <MargNetworkVisual compact className="is-panel" />;
  }

  if (project.visualType === "screenshots" && shot) {
    return (
      <Image
        src={shot.src}
        alt={shot.alt}
        width={1440}
        height={900}
        loading={eager ? "eager" : "lazy"}
        className="universe-panel-img"
      />
    );
  }

  return (
    <div className="universe-placeholder-art">
      <span className="universe-placeholder-monogram">
        {project.title.slice(0, 2).toUpperCase()}
      </span>
      <span className="universe-placeholder-caption">
        {project.liveStatus === "needs-confirmation"
          ? "Live URL needs confirmation"
          : "Screenshot awaiting confirmation"}
      </span>
    </div>
  );
}
