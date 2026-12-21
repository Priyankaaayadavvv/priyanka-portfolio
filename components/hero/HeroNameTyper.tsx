"use client";

import { useEffect, useState } from "react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

export interface HeroNameTyperProps {
  name: string;
  className?: string;
}

const CHAR_DELAYS_MS = [165, 130, 120, 145, 118, 135, 130, 155];

/**
 * Keyboard-cadence sequential typing animation for the Hero display name.
 * Types P -> R -> I -> Y -> A -> N -> K -> A once on mount with a blinking cursor,
 * then settles into a subtle starlight glow (never erases or loops).
 * Reserves full text layout space to prevent CLS and provides immediate SR text.
 */
export function HeroNameTyper({ name, className }: HeroNameTyperProps) {
  const reduceMotion = useReducedMotionSafe();
  const [count, setCount] = useState(0);
  const [cursorDone, setCursorDone] = useState(false);

  const visibleCount = reduceMotion ? name.length : count;
  const completed = visibleCount >= name.length;

  useEffect(() => {
    if (reduceMotion) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const step = (next: number) => {
      if (cancelled) return;
      setCount(next);
      if (next >= name.length) {
        timer = setTimeout(() => {
          if (!cancelled) setCursorDone(true);
        }, 1150);
        return;
      }
      const delay = CHAR_DELAYS_MS[next % CHAR_DELAYS_MS.length];
      timer = setTimeout(() => step(next + 1), delay);
    };

    timer = setTimeout(() => step(1), 280);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [name, reduceMotion]);

  return (
    <span
      className={cn(
        "hero-typer",
        completed && "is-complete",
        cursorDone && "is-cursor-faded",
        className
      )}
    >
      {/* Accessible full name read immediately by screen readers */}
      <span className="sr-only">{name}</span>

      {/* Invisible space reservation so layout never shifts while typing */}
      <span className="hero-typer-ghost" aria-hidden="true">
        {name}
      </span>

      {/* Visually typed letters + glowing cursor */}
      <span className="hero-typer-live" aria-hidden="true">
        {name.slice(0, visibleCount).split("").map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className="hero-typer-char"
          >
            {char}
          </span>
        ))}
        {!reduceMotion && <span className="hero-typer-cursor" />}
      </span>
    </span>
  );
}
