"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
  Orbit,
  Pause,
  Play,
} from "lucide-react";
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
  onXRay?: (project: Project) => void;
}

const ALL_FILTER = "All";

/**
 * Restored & upgraded 360-degree rotating project showcase:
 * - Starts with GrowthTrack centered in front
 * - Dynamic tag filtering from real projects[].tags
 * - High-contrast, legible titles
 * - Swipe (non-blocking vertical scroll), arrow buttons, and full keyboard controls
 * - Auto-rotation pauses on hover, focus, touch, or hidden tab
 * - Respects prefers-reduced-motion
 * - Smooth, uncropped mobile layout
 */
export function ProjectCarousel3D({ projects, onInspect, onXRay }: ProjectCarousel3DProps) {
  const reduceMotion = useReducedMotionSafe();

  // Place GrowthTrack first so it opens centered in front by default
  const orderedProjects = useMemo(() => {
    const gtIdx = projects.findIndex((p) => p.id === "growthtrack");
    if (gtIdx <= 0) return projects;
    return [projects[gtIdx], ...projects.slice(0, gtIdx), ...projects.slice(gtIdx + 1)];
  }, [projects]);

  // Simplified filter bar: All + 4 real tags covering all 5 projects
  const filterTags = useMemo(() => {
    const preferred = ["React", "AI APIs", "Database", "Role-Based Web Platform"];
    const available = new Set<string>();
    for (const p of orderedProjects) {
      for (const tag of p.tags) available.add(tag);
    }
    return [ALL_FILTER, ...preferred.filter((t) => available.has(t))];
  }, [orderedProjects]);

  const [selectedTag, setSelectedTag] = useState<string>(ALL_FILTER);
  const visibleProjects = useMemo(() => {
    if (selectedTag === ALL_FILTER) return orderedProjects;
    return orderedProjects.filter((p) => p.tags.includes(selectedTag));
  }, [orderedProjects, selectedTag]);

  const total = visibleProjects.length;
  const stepDeg = total > 0 ? 360 / total : 360;

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [radius, setRadius] = useState(375);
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
  const touchResumeTimerRef = useRef<number | null>(null);

  const angleTarget = useMotionValue(0);
  const smoothAngle = useSpring(angleTarget, {
    stiffness: 118,
    damping: 23,
    mass: 0.85,
  });

  const ringTransform = useTransform(
    smoothAngle,
    (deg) => `translateZ(-${radius}px) rotateY(${deg}deg)`
  );

  useEffect(() => {
    const updateLayout = () => {
      const w = window.innerWidth;
      setIsCompactScreen(w < 640);
      if (w < 420) setRadius(205);
      else if (w < 640) setRadius(235);
      else if (w < 960) setRadius(295);
      else setRadius(375);
    };
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  useEffect(() => {
    return () => {
      if (touchResumeTimerRef.current !== null) {
        window.clearTimeout(touchResumeTimerRef.current);
      }
    };
  }, []);

  const isPaused = isHovered || isFocused || isTouched || dragging || reduceMotion || total <= 1;

  // Pause orbit auto-rotation automatically when scrolled off-screen
  const [inView, setInView] = useState(true);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = shellRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoOrbit || isPaused || !inView) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const nextStep = Math.round(angleTarget.get() / stepDeg) - 1;
      angleTarget.set(nextStep * stepDeg);
      setActiveIndex(normalizeIndex(-nextStep, total));
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoOrbit, isPaused, inView, angleTarget, total, stepDeg]);

  function normalizeIndex(raw: number, len: number): number {
    if (len <= 0) return 0;
    return ((raw % len) + len) % len;
  }

  function handleSelectFilter(tag: string) {
    setSelectedTag(tag);
    setActiveIndex(0);
    angleTarget.set(0);
  }

  function rotateBySteps(deltaSteps: number) {
    if (total <= 1) return;
    const currentStep = Math.round(angleTarget.get() / stepDeg);
    const nextStep = currentStep + deltaSteps;
    angleTarget.set(nextStep * stepDeg);
    setActiveIndex(normalizeIndex(-nextStep, total));
  }

  function focusIndex(targetIdx: number) {
    if (total <= 1) {
      setActiveIndex(0);
      return;
    }
    const currentStep = Math.round(angleTarget.get() / stepDeg);
    const currentIdx = normalizeIndex(-currentStep, total);
    let diff = targetIdx - currentIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    rotateBySteps(-diff);
  }

  function pauseBrieflyForTouch() {
    setIsTouched(true);
    if (touchResumeTimerRef.current !== null) {
      window.clearTimeout(touchResumeTimerRef.current);
    }
    touchResumeTimerRef.current = window.setTimeout(() => {
      setIsTouched(false);
    }, 4500);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") pauseBrieflyForTouch();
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

    if (total > 1) {
      angleTarget.set(drag.startAngle + dx * 0.28);
    }
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    const drag = dragStartRef.current;
    if (!drag) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (total > 1) {
      const projected = angleTarget.get() + drag.velocity * 95;
      const snappedStep = Math.round(projected / stepDeg);
      angleTarget.set(snappedStep * stepDeg);
      setActiveIndex(normalizeIndex(-snappedStep, total));
    }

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
    } else if (event.key === "Home") {
      event.preventDefault();
      focusIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusIndex(total - 1);
    }
  }

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, total - 1));
  const activeProject = visibleProjects[safeActiveIndex] ?? visibleProjects[0];
  if (!activeProject) return null;

  const use3DOrbit = !reduceMotion && total >= 3;

  return (
    <div
      ref={shellRef}
      className="universe-carousel-shell orbit-refined-shell orbit-cinematic"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="360-degree rotating project showcase"
    >
      {/* Tag Filter Bar (derived strictly from real projects[].tags) */}
      <div className="orbit-filter-row">
        <div className="orbit-filter-pills" role="tablist" aria-label="Filter projects by technology">
          {filterTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectFilter(tag)}
                className={cn("orbit-filter-btn", active && "is-active")}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={cn("universe-tool-btn orbit-auto-btn", autoOrbit && !isPaused && "is-active")}
          onClick={() => setAutoOrbit((prev) => !prev)}
          disabled={reduceMotion || total <= 1}
          aria-pressed={autoOrbit}
          title={
            reduceMotion
              ? "Disabled by reduced-motion setting"
              : total <= 1
                ? "Auto-rotate requires multiple projects"
                : autoOrbit
                  ? "Pause auto-rotation"
                  : "Start auto-rotation"
          }
        >
          {autoOrbit ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          <span>{autoOrbit ? (isPaused && !reduceMotion && total > 1 ? "Paused" : "Auto-rotate") : "Paused"}</span>
        </button>
      </div>

      {/* 360° Cylinder Stage (or clean static/paired focus stage for reduced-motion or small filtered sets) */}
      <div
        ref={stageRef}
        className={cn(
          "universe-3d-stage orbit-refined-stage",
          dragging && "is-dragging",
          isCompactScreen && "is-compact-stage",
          !use3DOrbit && "is-flat-stage"
        )}
        onPointerDown={use3DOrbit ? handlePointerDown : undefined}
        onPointerMove={use3DOrbit ? handlePointerMove : undefined}
        onPointerUp={use3DOrbit ? handlePointerEnd : undefined}
        onPointerCancel={use3DOrbit ? handlePointerEnd : undefined}
        onTouchStart={pauseBrieflyForTouch}
      >
        <div className="universe-floor-ring orbit-floor-ring" aria-hidden="true" />

        {!use3DOrbit ? (
          <div className="universe-reduced-row orbit-flat-row">
            {visibleProjects.map((project, idx) => {
              const isFront = idx === safeActiveIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => (isFront ? onInspect(project) : setActiveIndex(idx))}
                  className={cn(
                    "universe-panel-card is-static orbit-panel-card",
                    isFront && "is-front"
                  )}
                >
                  <div className="universe-panel-preview orbit-panel-preview">
                    <PanelVisual project={project} eager={idx === 0} />
                    {project.liveStatus === "verified" && (
                      <span className="universe-live-chip orbit-live-chip">Live</span>
                    )}
                    {project.visualType === "marg-network" && (
                      <span className="universe-live-chip orbit-concept-chip">Concept diagram</span>
                    )}
                  </div>
                  <div className="universe-panel-meta orbit-panel-meta">
                    <div className="universe-panel-head">
                      <h3>{project.title}</h3>
                      {project.id === "growthtrack" && (
                        <span className="orbit-highlight-badge">Top 8</span>
                      )}
                    </div>
                    <p>{project.shortLabel}</p>
                    <div className="universe-panel-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="universe-mini-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <motion.div className="universe-3d-ring" style={{ transform: ringTransform }}>
            {visibleProjects.map((project, idx) => {
              const cardAngle = idx * stepDeg;
              const isFront = idx === safeActiveIndex;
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
                      "universe-panel-card orbit-panel-card",
                      isFront && "is-front"
                    )}
                  >
                    <div className="universe-panel-preview orbit-panel-preview">
                      <PanelVisual project={project} eager={idx === 0} />
                      <span className="orbit-card-gloss" aria-hidden="true" />
                      {project.liveStatus === "verified" && (
                        <span className="universe-live-chip orbit-live-chip">Live</span>
                      )}
                      {project.visualType === "marg-network" && (
                        <span className="universe-live-chip orbit-concept-chip">Concept diagram</span>
                      )}
                    </div>

                    <div className="universe-panel-meta orbit-panel-meta">
                      <div className="universe-panel-head">
                        <h3>{project.title}</h3>
                        {project.id === "growthtrack" && (
                          <span className="orbit-highlight-badge">Top 8</span>
                        )}
                      </div>
                      <p>{project.shortLabel}</p>
                      <div className="universe-panel-tags">
                        {project.tags.map((tag) => (
                          <span key={tag} className="universe-mini-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    {isFront && <span className="orbit-front-reflection" aria-hidden="true" />}
                  </button>
                </div>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Orbit Controls */}
      {total > 1 && (
        <div className="universe-controls-row orbit-controls-row">
          <button
            type="button"
            className="universe-arrow-btn orbit-arrow-btn"
            onClick={() => rotateBySteps(1)}
            aria-label="Previous project"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="universe-dots orbit-dots" role="tablist" aria-label="Select project in orbit">
            {visibleProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === safeActiveIndex}
                onClick={() => focusIndex(idx)}
                className={cn("universe-dot-btn orbit-dot-btn", idx === safeActiveIndex && "is-active")}
                aria-label={`Focus ${p.title}`}
              >
                <span className="orbit-dot-pip" aria-hidden="true" />
                <span className="universe-dot-name">{p.title}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="universe-arrow-btn orbit-arrow-btn"
            onClick={() => rotateBySteps(-1)}
            aria-label="Next project"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Calm subtle hint line */}
      <div className="orbit-caption-row" aria-hidden="true">
        <Orbit size={13} />
        <span>Drag, swipe, use arrows, or select a project</span>
      </div>

      {/* Active Project Detail Panel with smooth 3D hinge transition */}
      <AnimatePresence mode="wait">
        <motion.article
          key={activeProject.id}
          initial={reduceMotion ? false : { opacity: 0, y: 14, rotateX: 8, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -10, rotateX: -6, scale: 0.985 }}
          transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
          style={reduceMotion ? undefined : { transformPerspective: 1200, transformOrigin: "center top" }}
          aria-live="polite"
          className="orbit-detail-panel orbit-refined-detail"
        >
          <div className="orbit-detail-main">
            <div className="orbit-detail-badges">
              <span className="orbit-cat-label">{activeProject.shortLabel ?? "Project"}</span>
              {activeProject.id === "growthtrack" && (
                <span className="orbit-highlight-badge">Top 8 · HacXLerate 2026</span>
              )}
              {activeProject.liveStatus === "verified" && (
                <span className="orbit-status-tag is-live">Live</span>
              )}
              {activeProject.visualType === "marg-network" && (
                <span className="orbit-status-tag is-concept">Hackathon solution</span>
              )}
            </div>

            <h3>{activeProject.title}</h3>
            <p className="orbit-detail-desc">{activeProject.description}</p>

            {activeProject.highlights && activeProject.highlights.length > 0 && (
              <ul className="orbit-detail-highlights">
                {activeProject.highlights.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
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
              onClick={() => onInspect(activeProject)}
              leftIcon={<Eye size={15} />}
            >
              View details &amp; gallery
            </Button>
            {onXRay && (
              <Button
                variant="secondary"
                size="md"
                onClick={() => onXRay(activeProject)}
                leftIcon={<Layers size={15} />}
              >
                See how it&apos;s built
              </Button>
            )}
            {activeProject.liveUrl && activeProject.liveStatus === "verified" && (
              <Button
                variant="ghost"
                size="md"
                href={activeProject.liveUrl}
                target="_blank"
                rightIcon={<ArrowUpRight size={15} />}
              >
                Open live site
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
