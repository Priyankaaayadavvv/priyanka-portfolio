"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Cpu, Sparkles } from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

/**
 * Refined 3D Studio Stage for the original 3D-rendered developer avatar.
 * Features soft warm directional halo, offset matte backplate with parallax,
 * realistic cursor-tracked 3D tilt, gentle specular glare, grounded shadow,
 * and understated editorial badges matching the Warm Ivory / Midnight Pine palette.
 * NOTE: Original 3D-rendered illustration enhanced with interactive CSS 3D depth.
 */
export function HeroAvatarStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 160, damping: 24, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 160, damping: 24, mass: 0.7 });

  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const rotateY = useTransform(sx, [0, 1], [-8, 8]);
  const backX = useTransform(sx, [0, 1], [14, -14]);
  const backY = useTransform(sy, [0, 1], [10, -10]);
  const chip1X = useTransform(sx, [0, 1], [-14, 14]);
  const chip1Y = useTransform(sy, [0, 1], [-9, 9]);
  const chip2X = useTransform(sx, [0, 1], [12, -12]);
  const chip2Y = useTransform(sy, [0, 1], [8, -8]);
  const chip3X = useTransform(sx, [0, 1], [-8, 8]);
  const chip3Y = useTransform(sy, [0, 1], [11, -11]);

  const lx = useTransform(sx, [0, 1], ["12%", "88%"]);
  const ly = useTransform(sy, [0, 1], ["12%", "88%"]);
  const glare = useMotionTemplate`radial-gradient(290px circle at ${lx} ${ly}, var(--sheen-color), transparent 64%)`;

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
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="atelier-avatar-stage perspective-stage"
      aria-label="Original 3D-rendered developer avatar inside a softly lit editorial frame"
    >
      {/* Soft warm directional studio backdrop glow */}
      <div className="atelier-avatar-halo" aria-hidden="true" />

      {/* Offset architectural backplate card */}
      <motion.div
        aria-hidden="true"
        className="atelier-avatar-backplate"
        style={reduceMotion ? undefined : { x: backX, y: backY }}
      />

      {/* Restrained delicate ambient sparkle accents */}
      <span className="atelier-spark spark-a" aria-hidden="true" />
      <span className="atelier-spark spark-b" aria-hidden="true" />

      {/* Interactive tilted portrait card */}
      <motion.div
        className="atelier-avatar-rig"
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={reduceMotion ? undefined : { duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="atelier-avatar-frame">
          <div className="atelier-avatar-inner">
            <Image
              src="/images/avatar/priyanka-dev-avatar.jpg"
              alt="Original 3D-rendered illustration of Priyanka Yadav as a software developer seated at a laptop"
              width={1024}
              height={1024}
              priority
              className="atelier-avatar-img"
            />
            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                className="atelier-avatar-glare"
                style={{ background: glare }}
              />
            )}
          </div>
        </div>

        {/* Understated floating editorial chips */}
        <motion.div
          className="atelier-float-chip chip-rose"
          aria-hidden="true"
          style={reduceMotion ? undefined : { x: chip1X, y: chip1Y, transform: "translateZ(36px)" }}
        >
          <Code2 size={13} />
          <span>Full-Stack</span>
        </motion.div>

        <motion.div
          className="atelier-float-chip chip-sage"
          aria-hidden="true"
          style={reduceMotion ? undefined : { x: chip2X, y: chip2Y, transform: "translateZ(30px)" }}
        >
          <Sparkles size={12} />
          <span>AI Builder</span>
        </motion.div>

        <motion.div
          className="atelier-float-chip chip-champagne"
          aria-hidden="true"
          style={reduceMotion ? undefined : { x: chip3X, y: chip3Y, transform: "translateZ(42px)" }}
        >
          <Cpu size={12} />
          <span>CSE · 2024–28</span>
        </motion.div>
      </motion.div>

      {/* Soft grounded studio contact shadow */}
      <div className="atelier-avatar-shadow" aria-hidden="true" />
    </div>
  );
}
