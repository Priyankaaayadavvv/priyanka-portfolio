import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps {
  children: ReactNode;
  size?: "narrow" | "default" | "wide";
  className?: string;
}

const sizeMaxWidths: Record<NonNullable<ContainerProps["size"]>, string> = {
  narrow: "max-w-[var(--container-narrow)]",
  default: "max-w-[var(--container-default)]",
  wide: "max-w-[var(--container-wide)]",
};

/**
 * Responsive horizontal layout container aligned with design-system gutters.
 */
export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[var(--space-gutter)]",
        sizeMaxWidths[size],
        className
      )}
    >
      {children}
    </div>
  );
}
