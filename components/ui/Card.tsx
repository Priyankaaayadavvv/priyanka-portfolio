import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardSurface = "default" | "subtle" | "glass" | "elevated";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps {
  children: ReactNode;
  surface?: CardSurface;
  padding?: CardPadding;
  className?: string;
}

const surfaceClasses: Record<CardSurface, string> = {
  default: "bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)]",
  subtle: "bg-[var(--bg-surface-subtle)] border border-[var(--border-subtle)]",
  glass: "surface-glass shadow-[var(--shadow-sm)]",
  elevated: "card-depth",
};

const paddingClasses: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

/**
 * Consistent Card surface primitive aligned with light and dark theme tokens.
 */
export function Card({
  children,
  surface = "default",
  padding = "md",
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] transition-[border-color,box-shadow,background-color] duration-200 ease-[var(--ease-smooth)]",
        surfaceClasses[surface],
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
