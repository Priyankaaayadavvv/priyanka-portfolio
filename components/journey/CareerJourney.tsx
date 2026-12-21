"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Compass } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import {
  JOURNEY_MOBILE_PATH,
  JOURNEY_ROAD_PATH,
  JOURNEY_VIEWBOX_HEIGHT,
  JOURNEY_VIEWBOX_WIDTH,
  JourneyRoad,
  MOBILE_MILESTONE_COORDS,
} from "@/components/journey/JourneyRoad";
import { JourneyMilestone } from "@/components/journey/JourneyMilestone";
import { CareerJourneyInfoCard } from "@/components/journey/JourneyInfoCard";
import { JourneyProgress } from "@/components/journey/JourneyProgress";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { careerJourneyMilestones } from "@/data/portfolio";

const DESKTOP_LABEL_POSITIONS = ["above", "above", "below", "above", "below", "above"] as const;

/**
 * Interactive 3D Career Journey Map.
 * Visitors can glide their cursor along the winding road, hover/focus milestones,
 * click to lock focus, or tap milestones cleanly on mobile devices.
 */
export function CareerJourney() {
  const milestones = careerJourneyMilestones;
  const reduceMotion = useReducedMotionSafe();

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lockedIndex, setLockedIndex] = useState<number | null>(null);
  const [cursorProgress, setCursorProgress] = useState<number | null>(null);
  const [fractions, setFractions] = useState<number[]>(() =>
    milestones.map((m) => m.pathFraction)
  );
  const samplePointsRef = useRef<Array<{ len: number; x: number; y: number }>>([]);

  const stageRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scrollDepthY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const activeIndex = hoveredIndex ?? lockedIndex ?? 0;
  const activeMilestone = milestones[activeIndex] ?? milestones[0];

  // Subtle camera-like 3D stage tilt reacting to pointer & active milestone
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.9 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.9 });

  const stageRotateX = useTransform(smoothY, [0, 1], [15, 7]);
  const stageRotateY = useTransform(smoothX, [0, 1], [-5.5, 5.5]);
  const stageShiftX = useTransform(smoothX, [0, 1], [10, -10]);
  const stageShiftY = useTransform(smoothY, [0, 1], [6, -6]);

  // Precompute sampled SVG road coordinates once on client for zero-allocation cursor tracking
  useEffect(() => {
    const ns = "http://www.w3.org/2000/svg";
    const tempPath = document.createElementNS(ns, "path");
    tempPath.setAttribute("d", JOURNEY_ROAD_PATH);
    const total = tempPath.getTotalLength();
    const count = 160;
    const pts: Array<{ len: number; x: number; y: number }> = [];
    for (let i = 0; i <= count; i++) {
      const len = (total * i) / count;
      const pt = tempPath.getPointAtLength(len);
      pts.push({ len: total > 0 ? len / total : 0, x: pt.x, y: pt.y });
    }
    samplePointsRef.current = pts;
  }, []);

  // Gentle camera drift when locked milestone changes
  useEffect(() => {
    const m = milestones[activeIndex];
    if (!m) return;
    if (hoveredIndex === null) {
      pointerX.set(m.x / JOURNEY_VIEWBOX_WIDTH);
      pointerY.set(m.y / JOURNEY_VIEWBOX_HEIGHT);
    }
  }, [activeIndex, hoveredIndex, milestones, pointerX, pointerY]);

  const handlePathMeasure = useCallback((measured: number[]) => {
    setFractions(measured);
  }, []);

  function handleStageMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!stageRef.current || reduceMotion) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;

    const rect = stageRef.current.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    pointerX.set(nx);
    pointerY.set(ny);

    // Map pointer into SVG viewBox coordinates
    const vx = nx * JOURNEY_VIEWBOX_WIDTH;
    const vy = ny * JOURNEY_VIEWBOX_HEIGHT;

    const samplePoints = samplePointsRef.current;
    if (samplePoints.length > 0) {
      let nearest = samplePoints[0];
      let bestDist = Infinity;
      for (const s of samplePoints) {
        const dx = s.x - vx;
        const dy = s.y - vy;
        const d = dx * dx + dy * dy;
        if (d < bestDist) {
          bestDist = d;
          nearest = s;
        }
      }
      setCursorProgress(nearest.len);

      // Smoothly activate nearest milestone when cursor glides near the road
      let closestIdx = activeIndex;
      let closestFracDist = Infinity;
      fractions.forEach((f, idx) => {
        const dist = Math.abs(f - nearest.len);
        if (dist < closestFracDist) {
          closestFracDist = dist;
          closestIdx = idx;
        }
      });

      if (bestDist < 175 * 175 && closestIdx !== hoveredIndex) {
        setHoveredIndex(closestIdx);
      }
    }
  }

  function handleStageMouseLeave() {
    setHoveredIndex(null);
    setCursorProgress(null);
  }

  function handleSelectMilestone(index: number) {
    setLockedIndex(index);
    setHoveredIndex(null);
    setCursorProgress(null);
  }

  function handleToggleLock() {
    setLockedIndex((prev) => (prev === activeIndex ? null : activeIndex));
  }

  function handlePrev() {
    const next = Math.max(0, activeIndex - 1);
    setLockedIndex(next);
    setHoveredIndex(null);
    setCursorProgress(null);
  }

  function handleNext() {
    const next = Math.min(milestones.length - 1, activeIndex + 1);
    setLockedIndex(next);
    setHoveredIndex(null);
    setCursorProgress(null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "Home") {
      event.preventDefault();
      handleSelectMilestone(0);
    } else if (event.key === "End") {
      event.preventDefault();
      handleSelectMilestone(milestones.length - 1);
    }
  }

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="section journey-section"
      aria-label="Career Journey"
    >
      <Reveal>
        <div className="journey-header-row">
          <SectionHeading
            eyebrow="Career Journey"
            title="The road I'm building on."
            description="Move your cursor along the route, click any milestone to lock its details, or step through each stage with your keyboard."
            index="06"
          />
          <div className="journey-hint-pill" aria-hidden="true">
            <Compass size={14} />
            <span>Glide along the road to explore</span>
          </div>
        </div>

        <div
          className="journey-shell"
          onKeyDown={handleKeyDown}
        >
          {/* Desktop & Tablet Interactive 3D Winding Road */}
          <div
            ref={stageRef}
            className={`journey-3d-viewport env-${activeMilestone.id}`}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
          >
            <motion.div
              className="journey-stage-backdrop"
              style={reduceMotion ? undefined : { y: scrollDepthY }}
              aria-hidden="true"
            />
            <div className="journey-env-accent" aria-hidden="true" />

            <motion.div
              className="journey-3d-plane"
              style={
                reduceMotion
                  ? undefined
                  : {
                      rotateX: stageRotateX,
                      rotateY: stageRotateY,
                      x: stageShiftX,
                      y: stageShiftY,
                      transformStyle: "preserve-3d",
                    }
              }
            >
              <div className="journey-road-layer">
                <JourneyRoad
                  milestones={milestones}
                  activeIndex={activeIndex}
                  cursorProgress={cursorProgress}
                  onPathMeasure={handlePathMeasure}
                  variant="desktop"
                />

                {/* Milestone beacons anchored precisely to SVG viewBox percentages */}
                <div className="journey-markers-overlay">
                  {milestones.map((milestone, idx) => (
                    <JourneyMilestone
                      key={milestone.id}
                      milestone={milestone}
                      index={idx}
                      isActive={idx === activeIndex}
                      isPassed={idx < activeIndex}
                      isLocked={idx === lockedIndex}
                      labelPosition={DESKTOP_LABEL_POSITIONS[idx] ?? "below"}
                      positionStyle={{
                        left: `${(milestone.x / JOURNEY_VIEWBOX_WIDTH) * 100}%`,
                        top: `${(milestone.y / JOURNEY_VIEWBOX_HEIGHT) * 100}%`,
                      }}
                      onHover={() => setHoveredIndex(idx)}
                      onSelect={() => handleSelectMilestone(idx)}
                      variant="desktop"
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating Editorial Information Card (Desktop/Tablet) */}
            <div className="journey-floating-card-wrap">
              <CareerJourneyInfoCard
                milestone={activeMilestone}
                isLocked={lockedIndex === activeIndex}
                onToggleLock={handleToggleLock}
              />
            </div>
          </div>

          {/* Mobile Vertically Adapted Winding Journey */}
          <div className="journey-mobile-layout" data-path-ref={JOURNEY_MOBILE_PATH.slice(0, 8)}>
            <div className="journey-mobile-map">
              <JourneyRoad
                milestones={milestones}
                activeIndex={activeIndex}
                cursorProgress={null}
                variant="mobile"
              />
              <div className="journey-markers-overlay is-mobile">
                {milestones.map((milestone, idx) => {
                  const pt = MOBILE_MILESTONE_COORDS[idx] ?? MOBILE_MILESTONE_COORDS[0];
                  return (
                    <JourneyMilestone
                      key={milestone.id}
                      milestone={milestone}
                      index={idx}
                      isActive={idx === activeIndex}
                      isPassed={idx < activeIndex}
                      isLocked={idx === lockedIndex}
                      labelPosition={milestone.mobileSide === "right" ? "right" : "left"}
                      positionStyle={{
                        left: `${(pt.x / 360) * 100}%`,
                        top: `${(pt.y / 760) * 100}%`,
                      }}
                      onHover={() => {}}
                      onSelect={() => handleSelectMilestone(idx)}
                      variant="mobile"
                    />
                  );
                })}
              </div>
            </div>

            <CareerJourneyInfoCard
              milestone={activeMilestone}
              isLocked={lockedIndex === activeIndex}
              onToggleLock={handleToggleLock}
              className="journey-mobile-card"
            />
          </div>

          {/* Route Stepper & Accessible Controls */}
          <JourneyProgress
            milestones={milestones}
            activeIndex={activeIndex}
            lockedIndex={lockedIndex}
            onSelect={handleSelectMilestone}
            onPrev={handlePrev}
            onNext={handleNext}
            onToggleLock={handleToggleLock}
          />
        </div>
      </Reveal>
    </section>
  );
}
