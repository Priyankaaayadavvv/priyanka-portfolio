"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

export interface TiltGlossCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
  ariaLabel?: string;
  dataCursor?: string;
  accentColor?: string;
}

/**
 * Reusable glossy 3D perspective tilt card with live cursor-following reflection sheen.
 */
export function TiltGlossCard({
  children,
  className,
  maxTilt = 8,
  onClick,
  ariaLabel,
  dataCursor,
  accentColor,
}: TiltGlossCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 260, damping: 22, mass: 0.55 });
  const sy = useSpring(py, { stiffness: 260, damping: 22, mass: 0.55 });

  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);
  const gx = useTransform(sx, [0, 1], ["0%", "100%"]);
  const gy = useTransform(sy, [0, 1], ["0%", "100%"]);
  const gloss = useMotionTemplate`radial-gradient(360px circle at ${gx} ${gy}, rgba(255,255,255,0.22), transparent 62%)`;

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    const r = ref.current.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    py.set(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
  }

  function handleLeave() {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div className="perspective-stage tilt-gloss-outer">
      <motion.div
        ref={ref}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        aria-label={ariaLabel}
        data-cursor={dataCursor}
        onClick={onClick}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        whileHover={reduceMotion ? undefined : { y: -6, scale: 1.015 }}
        style={
          reduceMotion
            ? accentColor
              ? ({ ["--card-accent" as string]: accentColor } as React.CSSProperties)
              : undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                ...(accentColor ? ({ ["--card-accent" as string]: accentColor } as React.CSSProperties) : {}),
              }
        }
        className={cn("tilt-gloss-card", hovered && "is-hovered", onClick && "is-clickable", className)}
      >
        <span className="tilt-gloss-border" aria-hidden="true" />
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            className="tilt-gloss-sheen"
            style={{ background: gloss, opacity: hovered ? 1 : 0 }}
          />
        )}
        <div className="tilt-gloss-inner">{children}</div>
      </motion.div>
    </div>
  );
}
