"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

/**
 * Centerpiece 3D Avatar Stage:
 * Uses the exact existing /images/avatar/priyanka-dev-avatar.jpg image (unaltered).
 * Features layered 3D depth backplates, pointer-tracked tilt, gentle float,
 * specular sheen, and two tilted cobalt & amber 3D orbiting rings.
 * Designed to sit directly in front of the Three.js Dijkstra routing graph
 * as one connected 3D hero scene.
 */
export function HeroAvatarStage({ isSpeaking = false }: { isSpeaking?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 150, damping: 22, mass: 0.65 });
  const sy = useSpring(py, { stiffness: 150, damping: 22, mass: 0.65 });

  const rotateX = useTransform(sy, [0, 1], [10, -10]);
  const rotateY = useTransform(sx, [0, 1], [-12, 12]);
  const backX = useTransform(sx, [0, 1], [18, -18]);
  const backY = useTransform(sy, [0, 1], [14, -14]);
  const bracketX = useTransform(sx, [0, 1], [-10, 10]);
  const bracketY = useTransform(sy, [0, 1], [-8, 8]);

  const lx = useTransform(sx, [0, 1], ["8%", "92%"]);
  const ly = useTransform(sy, [0, 1], ["8%", "92%"]);
  const glare = useMotionTemplate`radial-gradient(280px circle at ${lx} ${ly}, rgba(255,255,255,0.28), transparent 62%)`;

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
      className="cobalt-avatar-stage"
      initial={reduceMotion ? false : { opacity: 0.92, scale: 0.92, rotateY: -10 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      style={{ transformPerspective: 1200 }}
    >
      {/* Dual 3D tilted orbiting rings weaving around the avatar */}
      <div className="cobalt-orbit-ring ring-outer" aria-hidden="true">
        <span className="orbit-bead bead-cobalt" />
      </div>
      <div className="cobalt-orbit-ring ring-inner" aria-hidden="true">
        <span className="orbit-bead bead-amber" />
      </div>

      {/* Offset architectural depth slab */}
      <motion.div
        aria-hidden="true"
        className="cobalt-avatar-backplate"
        style={reduceMotion ? undefined : { x: backX, y: backY }}
      />

      {/* Pointer-tilted floating 3D avatar frame (gentle speaking motion when intro.mp3 plays) */}
      <motion.div
        className={`cobalt-avatar-rig ${isSpeaking ? "is-speaking" : ""}`}
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={
          reduceMotion
            ? undefined
            : isSpeaking
              ? { y: [0, -7, -2, -8, 0], rotateZ: [0, 0.9, -0.7, 0.6, 0] }
              : { y: [0, -9, 0], rotateZ: 0 }
        }
        transition={
          reduceMotion
            ? undefined
            : isSpeaking
              ? { duration: 1.9, repeat: Infinity, ease: "easeInOut" }
              : { duration: 5.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <div className="cobalt-avatar-frame">
          <div className="cobalt-avatar-inner">
            <Image
              src="/images/avatar/priyanka-dev-avatar.jpg"
              alt="3D illustration of Priyanka Yadav as a software developer seated at a laptop"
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
        </div>

        {/* Recessed architectural corner ticks floating forward in Z */}
        <motion.span
          aria-hidden="true"
          className="avatar-corner corner-tl"
          style={reduceMotion ? undefined : { x: bracketX, y: bracketY, transform: "translateZ(28px)" }}
        />
        <motion.span
          aria-hidden="true"
          className="avatar-corner corner-br"
          style={reduceMotion ? undefined : { x: bracketX, y: bracketY, transform: "translateZ(28px)" }}
        />
      </motion.div>

      {/* Crisp grounded floor contact shadow */}
      <div className="cobalt-avatar-shadow" aria-hidden="true" />
    </motion.div>
  );
}
