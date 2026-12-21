import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "neutral" | "lavender" | "blue" | "pink" | "peach" | "outline";
export type BadgeSize = "sm" | "md";

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  size?: BadgeSize;
  dot?: boolean;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral:
    "bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]",
  lavender:
    "bg-[var(--accent-lavender-soft)] text-[var(--accent-lavender-strong)] border-[color-mix(in_srgb,var(--accent-lavender)_45%,transparent)]",
  blue:
    "bg-[var(--accent-blue-soft)] text-[var(--accent-blue-strong)] border-[color-mix(in_srgb,var(--accent-blue)_45%,transparent)]",
  pink:
    "bg-[var(--accent-pink-soft)] text-[var(--accent-pink-strong)] border-[color-mix(in_srgb,var(--accent-pink)_45%,transparent)]",
  peach:
    "bg-[var(--accent-peach-soft)] text-[var(--text-primary)] border-[color-mix(in_srgb,var(--accent-peach)_45%,transparent)]",
  outline:
    "bg-transparent text-[var(--text-muted)] border-[var(--border-subtle)]",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-2.5 py-1 text-[10px] tracking-[0.08em]",
  md: "px-3 py-1.5 text-[11px] tracking-[0.06em]",
};

/**
 * Semantic pastel/neutral pill badge for status labels and tech tags.
 */
export function Badge({
  children,
  tone = "neutral",
  size = "sm",
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border font-medium uppercase leading-none",
        toneClasses[tone],
        sizeClasses[size],
        className
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-current opacity-85"
        />
      )}
      {children}
    </span>
  );
}
