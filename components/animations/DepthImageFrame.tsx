"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface DepthImageFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
}

/**
 * Pointer-tracked subtle depth container for portraits and editorial media.
 * Adds inner micro-parallax and gentle hover edge lighting while preserving aspect ratio.
 */
export function DepthImageFrame({
  children,
  className,
  innerClassName,
  maxTilt = 5,
}: DepthImageFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING_TILT);
  const sy = useSpring(py, SPRING_TILT);

  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);
  const imgX = useTransform(sx, [0, 1], [-8, 8]);
  const imgY = useTransform(sy, [0, 1], [-6, 6]);

  const lightX = useTransform(sx, [0, 1], ["15%", "85%"]);
  const lightY = useTransform(sy, [0, 1], ["10%", "85%"]);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${lightX} ${lightY}, var(--spotlight-card), transparent 70%)`;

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
    <div className="perspective-stage">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn("relative will-change-transform", className)}
      >
        <motion.div
          style={reduceMotion ? undefined : { x: imgX, y: imgY, scale: hovered ? 1.03 : 1 }}
          transition={{ duration: 0.45 }}
          className={cn("relative h-full w-full", innerClassName)}
        >
          {children}
        </motion.div>
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{ background: sheen, opacity: hovered ? 1 : 0 }}
          />
        )}
      </motion.div>
    </div>
  );
}
