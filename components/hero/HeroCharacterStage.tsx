"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

/**
 * Easy-to-upgrade frame sequence for the hero walk-in entrance.
 * Swap or append opposite-leg frames (e.g. walk-3.webp, walk-4.webp) here later
 * and the entrance choreography will automatically step through all of them.
 */
export const WALK_SEQUENCE_FRAMES = [
  "/images/avatar/poses/walk-1.webp",
  "/images/avatar/poses/walk-2.webp",
] as const;

const STANDING_SRC = "/images/avatar/poses/standing.webp";
const WAVING_SRC = "/images/avatar/poses/waving.webp";

type HeroPoseKey = `walk-${number}` | "standing" | "waving";

/**
 * Hero Character Entrance (~1.35s, plays once, NO looping walk):
 * walk-1 -> walk-2 -> standing -> waving.
 * All frames are preloaded and stacked on a locked baseline so there is
 * zero flicker, zero pop-in, and zero sliding.
 */
export function HeroCharacterStage() {
  const reduceMotion = useReducedMotionSafe();
  const [pose, setPose] = useState<HeroPoseKey>(reduceMotion ? "waving" : "walk-0");
  const [entered, setEntered] = useState<boolean>(reduceMotion);

  useEffect(() => {
    if (reduceMotion) return;

    const timers: number[] = [];
    const walkCount = WALK_SEQUENCE_FRAMES.length;
    const stepMs = Math.round(740 / Math.max(1, walkCount)); // ~370ms per walk frame

    // Kick off walk-frame progression
    for (let i = 1; i < walkCount; i++) {
      timers.push(window.setTimeout(() => setPose(`walk-${i}`), i * stepMs));
    }

    // Plant firmly in standing pose (~740ms)
    timers.push(
      window.setTimeout(() => {
        setPose("standing");
        setEntered(true);
      }, walkCount * stepMs)
    );

    // Transition smoothly to waving greeting (~1060ms -> settled by ~1.35s)
    timers.push(
      window.setTimeout(() => {
        setPose("waving");
      }, walkCount * stepMs + 320)
    );

    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, [reduceMotion]);

  // Subtle horizontal step progression matching each walk frame (zero continuous slide)
  const targetX = (() => {
    if (reduceMotion || pose === "standing" || pose === "waving") return 0;
    const idx = Number(pose.replace("walk-", ""));
    const frac = idx / Math.max(1, WALK_SEQUENCE_FRAMES.length);
    return Math.round(-68 * (1 - frac * 0.72));
  })();

  const targetY = pose.startsWith("walk-")
    ? Number(pose.replace("walk-", "")) % 2 === 0
      ? -4
      : 0
    : 0;

  return (
    <div
      className="hero-character-stage"
      aria-label="Animated 3D character of Priyanka Yadav walking in and waving hello"
    >
      {/* Subtle grounded cinema spotlight pool */}
      <span className="hero-char-floor-pool" aria-hidden="true" />

      <motion.div
        className="hero-char-mover"
        initial={reduceMotion ? false : { x: -72, y: -4 }}
        animate={{ x: targetX, y: targetY }}
        transition={{ duration: pose.startsWith("walk-") ? 0.34 : 0.28, ease: EASE_EDITORIAL }}
      >
        <motion.div
          className="hero-char-stack"
          animate={
            reduceMotion || !entered
              ? { y: 0, rotateZ: 0 }
              : { y: [0, -3, 0], rotateZ: [0, 0.5, 0, -0.4, 0] }
          }
          transition={
            reduceMotion || !entered
              ? undefined
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          {WALK_SEQUENCE_FRAMES.map((src, idx) => {
            const key: HeroPoseKey = `walk-${idx}`;
            const active = pose === key;
            return (
              <Image
                key={src}
                src={src}
                alt={idx === 0 ? "Priyanka Yadav 3D character walking in" : ""}
                aria-hidden={!active}
                width={420}
                height={500}
                priority
                className={`hero-pose-img ${active ? "is-active" : ""}`}
              />
            );
          })}

          <Image
            src={STANDING_SRC}
            alt="Priyanka Yadav 3D character standing"
            aria-hidden={pose !== "standing"}
            width={768}
            height={1024}
            priority
            className={`hero-pose-img is-full ${pose === "standing" ? "is-active" : ""}`}
          />

          <Image
            src={WAVING_SRC}
            alt="Priyanka Yadav 3D character waving hello"
            aria-hidden={pose !== "waving"}
            width={768}
            height={1024}
            priority
            className={`hero-pose-img is-full ${pose === "waving" ? "is-active" : ""}`}
          />
        </motion.div>

        {/* Grounded contact shadow directly beneath her shoes */}
        <span className="hero-char-shadow" aria-hidden="true" />
      </motion.div>
    </div>
  );
}
