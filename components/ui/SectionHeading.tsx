import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

/**
 * Clean editorial section header with dusty-rose eyebrow rule and display serif title.
 * Intentionally free of decorative section numbering.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const headingClass = as === "h1" ? "type-h1" : as === "h3" ? "type-h3" : "type-h2";

  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <span
          className={cn(
            "type-label mb-3.5 inline-flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span aria-hidden="true" className="h-px w-6 bg-[var(--accent-primary)] opacity-75" />
          {eyebrow}
        </span>
        <HeadingTag className={cn(headingClass, "m-0 text-[var(--text-primary)]")}>
          {title}
        </HeadingTag>
        {description && (
          <p className="type-body mt-4 max-w-xl text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className="flex shrink-0 items-center gap-5">{action}</div>
      )}
    </div>
  );
}
