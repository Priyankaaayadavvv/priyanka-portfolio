"use client";

import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";

const STARS = [
  { x: "6%", y: "14%", s: 2, d: "0s", dur: "4.6s" },
  { x: "14%", y: "34%", s: 1.5, d: "1.1s", dur: "5.8s" },
  { x: "22%", y: "12%", s: 2.5, d: "2.2s", dur: "4.9s" },
  { x: "31%", y: "68%", s: 1.5, d: "0.7s", dur: "6.2s" },
  { x: "39%", y: "22%", s: 2, d: "3.1s", dur: "5.2s" },
  { x: "48%", y: "84%", s: 2, d: "1.6s", dur: "4.8s" },
  { x: "58%", y: "10%", s: 1.5, d: "2.8s", dur: "5.5s" },
  { x: "66%", y: "42%", s: 2.5, d: "0.4s", dur: "4.4s" },
  { x: "75%", y: "18%", s: 1.5, d: "1.9s", dur: "6.0s" },
  { x: "82%", y: "72%", s: 2, d: "0.9s", dur: "5.1s" },
  { x: "89%", y: "28%", s: 2.5, d: "2.5s", dur: "4.7s" },
  { x: "94%", y: "56%", s: 1.5, d: "1.3s", dur: "5.9s" },
  { x: "10%", y: "78%", s: 2, d: "2.1s", dur: "5.4s" },
  { x: "62%", y: "78%", s: 1.5, d: "0.6s", dur: "4.5s" },
] as const;

/**
 * Restrained Burgundy + Soft Ivory galaxy atmosphere for The Project Universe.
 * Uses subtle CSS twinkling stars, soft nebula washes, and floating geometric accents.
 */
export function UniverseBackground() {
  const reduceMotion = useReducedMotionSafe();

  return (
    <div className="universe-bg" aria-hidden="true">
      {/* Subtle nebula gradients anchored in Burgundy / Dusty Pink / muted accent hints */}
      <div className="universe-nebula nebula-burgundy" />
      <div className="universe-nebula nebula-violet" />
      <div className="universe-nebula nebula-emerald" />

      {/* Subtle orbital ring */}
      <ParallaxLayer offset={-22} className="universe-orbit-wrap">
        <div className="universe-orbit-ring ring-a" />
        <div className="universe-orbit-ring ring-b" />
      </ParallaxLayer>

      {/* Miniature playful floating geometric accents */}
      <div className={`universe-geo geo-diamond ${reduceMotion ? "no-anim" : ""}`} />
      <div className={`universe-geo geo-ring ${reduceMotion ? "no-anim" : ""}`} />
      <div className={`universe-geo geo-spark ${reduceMotion ? "no-anim" : ""}`}>✦</div>

      {/* Calm twinkling starfield (low count, never flashing) */}
      <div className="universe-stars">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className={`universe-star ${reduceMotion ? "no-anim" : ""}`}
            style={{
              left: star.x,
              top: star.y,
              width: `${star.s}px`,
              height: `${star.s}px`,
              animationDelay: star.d,
              animationDuration: star.dur,
            }}
          />
        ))}
      </div>
    </div>
  );
}
