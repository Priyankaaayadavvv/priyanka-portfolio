"use client";

import { ParallaxLayer } from "@/components/animations/ParallaxLayer";

/**
 * Calm pastel backdrop for the 360° Project Orbit showcase.
 * Soft blush, muted lavender, and champagne washes with gentle guide rings.
 */
export function UniverseBackground() {
  return (
    <div className="universe-bg" aria-hidden="true">
      <div className="universe-nebula nebula-burgundy" />
      <div className="universe-nebula nebula-violet" />
      <div className="universe-nebula nebula-emerald" />

      <ParallaxLayer offset={-18} className="universe-orbit-wrap">
        <div className="universe-orbit-ring ring-a" />
        <div className="universe-orbit-ring ring-b" />
      </ParallaxLayer>
    </div>
  );
}
