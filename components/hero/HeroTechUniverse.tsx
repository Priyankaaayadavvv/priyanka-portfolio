"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion, type MotionValue, useTransform } from "framer-motion";
import { TECH_BRANDS, TechBrandIcon, type TechBrandId } from "@/components/effects/TechBrandIcons";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

interface OrbitNode {
  id: TechBrandId;
  x: string;
  y: string;
  depth: number; // 0.45 (far) -> 1.15 (near)
  floatAmp: number;
  driftX: number;
  rotZ: number;
  dur: number;
  delay: number;
  size: "sm" | "md" | "lg";
  showOnMobile?: boolean;
}

/**
 * Balanced 3D spatial arrangement kept strictly inside safe viewport coordinates
 * (framing the right workspace card and subtle outer edges — never blocking text/CTAs).
 */
const HERO_ORBIT_NODES: OrbitNode[] = [
  // Primary hero orbital ring framing DevWorkspace3D
  // { id: "react", x: "54%", y: "13%", depth: 1.12, floatAmp: 14, driftX: 6, rotZ: 6, dur: 5.8, delay: 0.0, size: "lg", showOnMobile: true },
  // { id: "nextjs", x: "90%", y: "18%", depth: 1.0, floatAmp: 12, driftX: -5, rotZ: -5, dur: 6.4, delay: 0.4, size: "lg", showOnMobile: true },
  // { id: "openai", x: "92%", y: "48%", depth: 1.08, floatAmp: 15, driftX: -6, rotZ: 8, dur: 6.1, delay: 0.2, size: "md", showOnMobile: true },
  // { id: "supabase", x: "88%", y: "79%", depth: 0.96, floatAmp: 12, driftX: 5, rotZ: -6, dur: 6.8, delay: 0.6, size: "md", showOnMobile: true },
  // { id: "mongodb", x: "72%", y: "88%", depth: 0.85, floatAmp: 11, driftX: -4, rotZ: 5, dur: 7.2, delay: 0.9, size: "md" },
  // { id: "typescript", x: "48%", y: "81%", depth: 1.04, floatAmp: 13, driftX: 6, rotZ: -5, dur: 6.3, delay: 0.5, size: "md", showOnMobile: true },
  // { id: "gemini", x: "43%", y: "22%", depth: 0.9, floatAmp: 13, driftX: 5, rotZ: 7, dur: 5.9, delay: 0.3, size: "md", showOnMobile: true },
  // { id: "nodejs", x: "60%", y: "89%", depth: 0.78, floatAmp: 10, driftX: 4, rotZ: -4, dur: 7.5, delay: 0.8, size: "sm" },
  // { id: "aws", x: "81%", y: "12%", depth: 0.82, floatAmp: 11, driftX: -5, rotZ: 4, dur: 7.0, delay: 1.0, size: "md" },
  // { id: "python", x: "68%", y: "10%", depth: 0.92, floatAmp: 12, driftX: 5, rotZ: -6, dur: 6.5, delay: 0.7, size: "md" },
  // { id: "perplexity", x: "49%", y: "50%", depth: 0.68, floatAmp: 9, driftX: -4, rotZ: 5, dur: 7.9, delay: 1.2, size: "sm" },
  // { id: "vscode", x: "91%", y: "33%", depth: 0.72, floatAmp: 10, driftX: -4, rotZ: -5, dur: 7.4, delay: 1.1, size: "sm" },
  // { id: "microsoft", x: "90%", y: "64%", depth: 0.65, floatAmp: 9, driftX: 4, rotZ: 4, dur: 8.1, delay: 1.3, size: "sm" },
  // { id: "cloud", x: "37%", y: "12%", depth: 0.6, floatAmp: 9, driftX: 5, rotZ: -4, dur: 8.2, delay: 0.6, size: "sm" },
  // // Left outer accents — far from headline/CTA copy
  // { id: "github", x: "5%", y: "14%", depth: 0.66, floatAmp: 10, driftX: 4, rotZ: 5, dur: 7.6, delay: 0.4, size: "md" },
  // { id: "git", x: "22%", y: "12%", depth: 0.56, floatAmp: 9, driftX: -4, rotZ: -6, dur: 8.0, delay: 0.9, size: "sm" },
];

interface FloatingLangPill {
  label: string;
  x: string;
  y: string;
  depth: number;
  rotate: number;
  dur: number;
  delay: number;
  accent: string;
}

const FLOATING_LANGUAGES: FloatingLangPill[] = [
  // { label: "C++", x: "14%", y: "16%", depth: 0.55, rotate: -5, dur: 7.4, delay: 0.2, accent: "#4E78A8" },
  // { label: "Python", x: "75%", y: "18%", depth: 0.7, rotate: 4, dur: 6.8, delay: 0.5, accent: "#4B82B0" },
  // { label: "Java", x: "31%", y: "15%", depth: 0.58, rotate: -4, dur: 7.8, delay: 0.8, accent: "#C46A4D" },
  // { label: "JavaScript", x: "35%", y: "88%", depth: 0.68, rotate: 3, dur: 7.1, delay: 0.3, accent: "#C89D2B" },
  // { label: "TypeScript", x: "83%", y: "86%", depth: 0.62, rotate: -3, dur: 7.6, delay: 1.0, accent: "#3B74B5" },
  // { label: "SQL", x: "85%", y: "58%", depth: 0.72, rotate: -5, dur: 6.6, delay: 0.7, accent: "#6B7C96" },
  // { label: "HTML", x: "8%", y: "88%", depth: 0.5, rotate: -4, dur: 8.0, delay: 0.4, accent: "#CC6642" },
  // { label: "CSS", x: "22%", y: "89%", depth: 0.52, rotate: 5, dur: 7.9, delay: 1.1, accent: "#4B7CB8" },
];

function TechNodeItem({
  node,
  px,
  py,
  reduceMotion,
}: {
  node: OrbitNode;
  px: MotionValue<number>;
  py: MotionValue<number>;
  reduceMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const brand = TECH_BRANDS[node.id];

  // Strong, immediately noticeable cursor parallax scaled by depth layer
  const shiftX = useTransform(px, [0, 1], [-34 * node.depth, 34 * node.depth]);
  const shiftY = useTransform(py, [0, 1], [-26 * node.depth, 26 * node.depth]);

  return (
    <motion.div
      style={
        {
          left: node.x,
          top: node.y,
          x: reduceMotion ? 0 : shiftX,
          y: reduceMotion ? 0 : shiftY,
          ["--brand-accent" as string]: brand.accent,
        } as CSSProperties
      }
      className={cn(
        "htu-node-wrap",
        `size-${node.size}`,
        node.showOnMobile && "is-mobile-visible",
        hovered && "is-hovered"
      )}
    >
      <motion.div
        animate={
          reduceMotion || hovered
            ? undefined
            : {
              y: [0, -node.floatAmp, 2, -node.floatAmp * 0.5, 0],
              x: [0, node.driftX, 0, -node.driftX, 0],
              rotateZ: [-node.rotZ, node.rotZ, -node.rotZ],
              rotateY: [-10, 10, -10],
            }
        }
        transition={{
          duration: node.dur,
          delay: node.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={reduceMotion ? undefined : { scale: 1.22, rotateY: 20, y: -5 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        tabIndex={0}
        role="img"
        aria-label={`${brand.name} — ${brand.category}`}
        className="htu-node-tile"
      >
        <span className="htu-node-halo" aria-hidden="true" />
        <TechBrandIcon id={node.id} className="htu-node-svg" />

        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 5, scale: 0.9 }}
              transition={{ duration: 0.16 }}
              className="htu-tooltip"
              role="tooltip"
            >
              <strong>{brand.name}</strong>
              <small>{brand.category}</small>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/**
 * Living 3D Developer Universe inside the Hero section.
 * Features clearly visible continuously drifting programming languages,
 * authentic brand logos with soft brand-colored halos, rotating tilted orbital tracks,
 * cursor-responsive stereoscopic parallax, and interactive hover tooltips.
 */
export function HeroTechUniverse({
  pointerX,
  pointerY,
}: {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotionSafe();
  const farX = useTransform(pointerX, [0, 1], [-16, 16]);
  const farY = useTransform(pointerY, [0, 1], [-12, 12]);
  const ringRotY = useTransform(pointerX, [0, 1], [-12, 12]);
  const ringRotX = useTransform(pointerY, [0, 1], [54, 46]);

  return (
    <div className="htu-stage" aria-hidden="false">
      {/* Tilted 3D Orbital Tracks visibly sweeping behind the Hero workspace */}
      <motion.div
        className="htu-orbital-guides"
        aria-hidden="true"
        style={reduceMotion ? undefined : { rotateY: ringRotY, rotateX: ringRotX }}
      >
        <span className={cn("htu-guide-ring ring-outer", !reduceMotion && "is-spinning")} />
        <span className={cn("htu-guide-ring ring-inner", !reduceMotion && "is-spinning-rev")} />
        <span className={cn("htu-guide-ring ring-accent", !reduceMotion && "is-spinning")} />
      </motion.div>

      {/* Continuously Floating Programming Language Pills */}
      <motion.div
        style={reduceMotion ? undefined : { x: farX, y: farY }}
        className="htu-lang-layer"
        aria-hidden="true"
      >
        {FLOATING_LANGUAGES.map((lang) => (
          <motion.span
            key={lang.label}
            animate={
              reduceMotion
                ? undefined
                : {
                  y: [0, -10, 4, 0],
                  rotate: [lang.rotate - 2, lang.rotate + 2, lang.rotate - 2],
                }
            }
            transition={{
              duration: lang.dur,
              delay: lang.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={
              {
                left: lang.x,
                top: lang.y,
                ["--lang-accent" as string]: lang.accent,
              } as CSSProperties
            }
            className="htu-lang-pill"
          >
            <i className="htu-lang-dot" />
            {lang.label}
          </motion.span>
        ))}
      </motion.div>

      {/* Foreground & Mid-Layer Interactive Technology Brand Tiles */}
      <div className="htu-nodes-layer">
        {HERO_ORBIT_NODES.map((node) => (
          <TechNodeItem
            key={node.id}
            node={node}
            px={pointerX}
            py={pointerY}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </div>
  );
}
