"use client";

import { cn } from "@/lib/utils";

export type BackdropVariant =
  | "code-syntax"
  | "academic-nodes"
  | "orbit-grid"
  | "timeline-traces"
  | "constellation-glyphs"
  | "spotlight-facets"
  | "vault-grid"
  | "signal-arcs";

/**
 * Refined architectural background textures — clean, restrained, zero sticker clutter.
 */
export function SectionTechBackdrop({
  variant,
  className,
}: {
  variant: BackdropVariant;
  className?: string;
}) {
  return (
    <div
      className={cn("ed-section-tex", `ed-tex-${variant}`, className)}
      aria-hidden="true"
    />
  );
}
