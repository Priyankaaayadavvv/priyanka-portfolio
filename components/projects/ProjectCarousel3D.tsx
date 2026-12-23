"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Orbit,
  Pause,
  Play,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MargNetworkVisual } from "@/components/projects/MargNetworkVisual";
import { GrowthTrackEcosystem } from "@/components/projects/GrowthTrackEcosystem";
import { GroceryStockLogo } from "@/components/projects/GroceryStockLogo";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { Project } from "@/types/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface ProjectCarousel3DProps {
  projects: Project[];
  onInspect: (project: Project) => void;
}

/**
 * Single 360-degree rotating project showcase.
 * Supports drag/swipe with momentum, arrow controls, keyboard navigation,
 * direct project tabs, click-to-focus panels, and optional gentle auto-orbit.
 * Displays the active project's full details directly inside this component —
 * no duplicate card grid below.
 */
export function ProjectCarousel3D({ projects, onInspect }: ProjectCarousel3DProps) {
  const total = projects.length;
  const stepDeg = 360 / Math.max(1, total);
  const reduceMotion = useReducedMotionSafe();

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoOrbit, setAutoOrbit] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [radius, setRadius] = useState(390);
  const [isCompactScreen, setIsCompactScreen] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{
    x: number;
    startAngle: number;
    lastX: number;
    lastTime: number;
    velocity: number;
  } | null>(null);
  const draggedDistanceRef = useRef(0);

  const angleTarget = useMotionValue(0);
  const smoothAngle = useSpring(angleTarget, {
    stiffness: 115,
    damping: 22,
    mass: 0.9,
  });

  const ringTransform = useTransform(
    smoothAngle,
    (deg) => `translateZ(-${radius}px) rotateY(${deg}deg)`
  );

  useEffect(() => {
    const updateLayout = () => {
      const w = window.innerWidth;
      setIsCompactScreen(w < 640);
      if (w < 640) setRadius(210);
      else if (w < 960) setRadius(300);
      else setRadius(395);
    };
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  useEffect(() => {
    if (!autoOrbit || reduceMotion || dragging || total <= 1) return;
    const timer = window.setInterval(() => {
      const nextStep = Math.round(angleTarget.get() / stepDeg) - 1;
      angleTarget.set(nextStep * stepDeg);
      setActiveIndex(normalizeIndex(-nextStep, total));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoOrbit, reduceMotion, dragging, angleTarget, total, stepDeg]);

  function normalizeIndex(raw: number, len: number): number {
    return ((raw % len) + len) % len;
  }

  function rotateBySteps(deltaSteps: number) {
    const currentStep = Math.round(angleTarget.get() / stepDeg);
    const nextStep = currentStep + deltaSteps;
    angleTarget.set(nextStep * stepDeg);
    setActiveIndex(normalizeIndex(-nextStep, total));
  }

  function focusIndex(targetIdx: number) {
    const currentStep = Math.round(angleTarget.get() / stepDeg);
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

    const projected = angleTarget.get() + drag.velocity * 95;
    const snappedStep = Math.round(projected / stepDeg);
    angleTarget.set(snappedStep * stepDeg);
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
  if (!activeProject) return null;

  return (
    <div
      className="universe-carousel-shell"
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="360-degree rotating project showcase"
    >
      {/* Top toolbar */}
      <div className="universe-toolbar">
        <div className="universe-hint">
          <Orbit size={14} aria-hidden="true" />
          <span>Drag, swipe, or choose a project below to rotate the orbit</span>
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
            <span>{autoOrbit ? "Pause Orbit" : "Auto-Rotate"}</span>
          </button>
        </div>
      </div>

      {/* True 3D Cylinder Carousel Stage */}
      <div
        ref={stageRef}
        data-cursor="ORBIT"
        className={cn("universe-3d-stage", dragging && "is-dragging", isCompactScreen && "is-compact-stage")}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <div className="universe-floor-ring" aria-hidden="true" />

        {reduceMotion ? (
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
                  <h3>{project.title}</h3>
                  <p>{project.shortLabel}</p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <motion.div className="universe-3d-ring" style={{ transform: ringTransform }}>
            {projects.map((project, idx) => {
              const cardAngle = idx * stepDeg;
              const isFront = idx === activeIndex;
              return (
                <div
                  key={project.id}
                  style={{
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                  }}
                  className={cn("universe-ring-slot", isFront && "is-front")}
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
                        ? `Open gallery and details for ${project.title}`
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
                      {project.liveStatus === "verified" && (
                        <span className="universe-live-chip">Live</span>
                      )}
                      {project.visualType === "marg-network" && (
                        <span className="universe-live-chip is-concept">Concept Diagram</span>
                      )}
                    </div>

                    <div className="universe-panel-meta">
                      <div className="universe-panel-head">
                        <h3>{project.title}</h3>
                        {isFront && (
                          <span className="orbit-front-pill">Active</span>
                        )}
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

      {/* Orbit Navigation Controls */}
      <div className="universe-controls-row">
        <button
          type="button"
          className="universe-arrow-btn"
          onClick={() => rotateBySteps(1)}
          aria-label="Previous project"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="universe-dots" role="tablist" aria-label="Select project in orbit">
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

      {/* Unified Active Project Detail Panel (Single Source of Truth) */}
      <AnimatePresence mode="wait">
        <motion.article
          key={activeProject.id}
          initial={reduceMotion ? false : { opacity: 0, y: 14, rotateX: 5, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -10, rotateX: -4, scale: 0.985 }}
          whileHover={reduceMotion ? undefined : { y: -4, scale: 1.006 }}
          transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
          style={reduceMotion ? undefined : { transformPerspective: 1100, transformStyle: "preserve-3d" }}
          aria-live="polite"
          className={cn(
            "orbit-detail-panel",
            `u-accent-${activeProject.universeAccent ?? "violet"}`
          )}
        >
          <div className="orbit-detail-main">
            <div className="orbit-detail-badges">
              <Badge tone={activeProject.accent} size="sm" dot>
                {activeProject.shortLabel ?? "Project"}
              </Badge>
              {activeProject.liveStatus === "verified" && (
                <span className="orbit-status-tag is-live">Live Deployment</span>
              )}
              {activeProject.visualType === "marg-network" && (
                <span className="orbit-status-tag is-concept">Hackathon Solution</span>
              )}
            </div>

            <h3>{activeProject.title}</h3>
            <p className="orbit-detail-desc">{activeProject.description}</p>

            {activeProject.highlights && activeProject.highlights.length > 0 && (
              <ul className="orbit-detail-highlights">
                {activeProject.highlights.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="orbit-detail-stack">
              <span className="orbit-stack-label">Built with</span>
              <div className="orbit-stack-chips">
                {(activeProject.stack ?? activeProject.tags).map((tech) => (
                  <span key={tech} className="orbit-stack-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="orbit-detail-actions">
            <Button
              variant="primary"
              size="md"
              magnetic
              onClick={() => onInspect(activeProject)}
              leftIcon={<Eye size={15} />}
            >
              View Gallery & Details
            </Button>
            {activeProject.liveUrl && activeProject.liveStatus === "verified" && (
              <Button
                variant="secondary"
                size="md"
                href={activeProject.liveUrl}
                target="_blank"
                rightIcon={<ArrowUpRight size={15} />}
              >
                Open Live Site
              </Button>
            )}
          </div>
        </motion.article>
      </AnimatePresence>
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
          : "Preview awaiting confirmation"}
      </span>
    </div>
  );
}
