"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
}

/**
 * Lightweight hover-lighting surface using CSS custom properties (--spot-x / --spot-y).
 * Zero re-renders on pointer move.
 */
export function SpotlightSurface({ children, className }: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn("spotlight-surface relative overflow-hidden", className)}
    >
      {children}
    </div>
  );
}
