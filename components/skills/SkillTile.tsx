"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface SkillTileProps {
  name: string;
  highlighted?: boolean;
  index?: number;
}

/**
 * Interactive individual skill tile with subtle 3D tilt, animated burgundy border,
 * cursor-responsive radial lighting, and smooth scale feedback.
 * No invented proficiency bars, percentages, or ratings.
 */
export function SkillTile({
  name,
  highlighted = false,
  index = 0,
}: SkillTileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING_TILT);
  const sy = useSpring(py, SPRING_TILT);

  const rotateX = useTransform(sy, [0, 1], [6, -6]);
  const rotateY = useTransform(sx, [0, 1], [-6, 6]);
  const lightX = useTransform(sx, [0, 1], ["10%", "90%"]);
  const lightY = useTransform(sy, [0, 1], ["10%", "90%"]);
  const spotlight = useMotionTemplate`radial-gradient(180px circle at ${lightX} ${lightY}, var(--skill-spot), transparent 72%)`;

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    py.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
  }

  function handleLeave() {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
      transition={{
        duration: 0.36,
        delay: Math.min(index * 0.04, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={
        reduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 700,
              transformStyle: "preserve-3d",
            }
      }
      className={cn(
        "skill-tile",
        highlighted && "is-highlighted",
        hovered && "is-hovered"
      )}
    >
      <span aria-hidden="true" className="skill-tile-border-beam" />
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="skill-tile-light"
          style={{
            background: spotlight,
            opacity: hovered ? 1 : 0,
          }}
        />
      )}
      <span className="skill-tile-dot" aria-hidden="true" />
      <span className="skill-tile-label">{name}</span>
    </motion.div>
  );
}
