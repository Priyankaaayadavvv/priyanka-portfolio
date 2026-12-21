"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface Interactive3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  sheen?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

/**
 * Physical 3D pointer-tracked card using CSS perspective, Framer Motion springs,
 * dynamic cursor sheen, and diagonal holographic glass sweep.
 * Automatically disables tilt on touch devices and when prefers-reduced-motion is enabled.
 */
export function Interactive3DCard({
  children,
  className,
  maxTilt = 11,
  scale = 1.03,
  sheen = true,
  onClick,
  ariaLabel,
}: Interactive3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [hovered, setHovered] = useState(false);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const smoothX = useSpring(pointerX, SPRING_TILT);
  const smoothY = useSpring(pointerY, SPRING_TILT);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const sheenX = useTransform(smoothX, [0, 1], ["10%", "90%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["10%", "90%"]);
  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${sheenX} ${sheenY}, rgba(125, 211, 252, 0.24), rgba(139, 92, 246, 0.14) 40%, transparent 72%)`;

  function canTilt(event: MouseEvent<HTMLDivElement>): boolean {
    if (reduceMotion) return false;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return false;
    }
    return event.currentTarget !== null;
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!canTilt(event) || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nextX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const nextY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    pointerX.set(nextX);
    pointerY.set(nextY);
  }

  function handleMouseEnter() {
    setHovered(true);
  }

  function handleMouseLeave() {
    setHovered(false);
    pointerX.set(0.5);
    pointerY.set(0.5);
  }

  const interactiveProps = onClick
    ? {
        role: "button" as const,
        tabIndex: 0,
        "aria-label": ariaLabel,
        onClick,
        onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onClick();
          }
        },
      }
    : {};

  return (
    <div className="perspective-stage">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        whileHover={reduceMotion ? undefined : { scale, y: -8 }}
        whileTap={onClick && !reduceMotion ? { scale: 0.985 } : undefined}
        transition={SPRING_TILT}
        className={cn(
          "card-depth card-3d-luminous relative overflow-hidden rounded-[var(--radius-lg)]",
          hovered && "is-tilted-hovered",
          onClick && "cursor-pointer",
          className
        )}
        {...interactiveProps}
      >
        {sheen && !reduceMotion && (
          <>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
              style={{
                background: sheenBackground,
                opacity: hovered ? 1 : 0,
              }}
            />
            <span className="card-specular-sweep" aria-hidden="true" />
          </>
        )}
        <div className="relative z-0">{children}</div>
      </motion.div>
    </div>
  );
}
