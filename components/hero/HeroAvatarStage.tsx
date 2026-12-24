"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

/**
 * Calm, tactile centerpiece for the existing laptop avatar
 * (public/images/avatar/priyanka-dev-avatar.jpg — unaltered).
 * Features layered backplate depth, pointer-tracked 3D tilt, gentle float,
 * soft glare sheen, and a clean taped polaroid scrapbook corner accent.
 */
export function HeroAvatarStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 150, damping: 22, mass: 0.65 });
  const sy = useSpring(py, { stiffness: 150, damping: 22, mass: 0.65 });

  const rotateX = useTransform(sy, [0, 1], [8, -8]);
  const rotateY = useTransform(sx, [0, 1], [-10, 10]);
  const backX = useTransform(sx, [0, 1], [14, -14]);
  const backY = useTransform(sy, [0, 1], [10, -10]);

  const lx = useTransform(sx, [0, 1], ["10%", "90%"]);
  const ly = useTransform(sy, [0, 1], ["10%", "90%"]);
  const glare = useMotionTemplate`radial-gradient(280px circle at ${lx} ${ly}, rgba(255,255,255,0.22), transparent 64%)`;

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !stageRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    py.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="cobalt-avatar-stage is-focal-polaroid"
      initial={reduceMotion ? false : { opacity: 0.94, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      style={{ transformPerspective: 1200 }}
    >
      {/* Single clean offset backplate (no competing orbiting rings/graph) */}
      <motion.div
        aria-hidden="true"
        className="cobalt-avatar-backplate"
        style={reduceMotion ? undefined : { x: backX, y: backY }}
      />

      {/* Pointer-tilted floating polaroid avatar frame */}
      <motion.div
        className="cobalt-avatar-rig"
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={reduceMotion ? undefined : { duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="hero-polaroid-card">
          <span className="tape-strip tape-top-l" aria-hidden="true" />
          <span className="tape-strip tape-top-r" aria-hidden="true" />
          <div className="cobalt-avatar-inner">
            <Image
              src="/images/avatar/priyanka-dev-avatar.jpg"
              alt="3D illustration of Priyanka Yadav seated with her laptop"
              width={1024}
              height={1024}
              priority
              className="cobalt-avatar-img"
            />
            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                className="cobalt-avatar-glare"
                style={{ background: glare }}
              />
            )}
          </div>
          <span className="polaroid-caption-line" aria-hidden="true">
            Priyanka · Mumbai
          </span>
        </div>
      </motion.div>

      <div className="cobalt-avatar-shadow" aria-hidden="true" />
    </motion.div>
  );
}
