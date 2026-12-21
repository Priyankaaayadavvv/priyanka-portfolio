"use client";

import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import { Magnetic } from "@/components/animations/Magnetic";
import { cn, isExternalUrl } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "pastel" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  magnetic?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent shadow-[var(--shadow-accent)] hover:bg-[var(--accent-secondary)]",
  secondary:
    "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] shadow-[var(--shadow-xs)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]",
  pastel:
    "bg-[var(--accent-soft)] text-[var(--text-primary)] border-[var(--border-subtle)] shadow-[var(--shadow-xs)] hover:border-[var(--accent-primary)] hover:bg-[color-mix(in_srgb,var(--accent-soft)_78%,var(--accent-primary)_14%)]",
  ghost:
    "bg-transparent text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-[color-mix(in_srgb,var(--accent-soft)_40%,transparent)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 text-[12px] tracking-[0.04em] uppercase gap-1.5",
  md: "min-h-11 px-5 text-[length:var(--text-button)] tracking-[0.03em] gap-2",
  lg: "min-h-12 px-7 text-[15px] tracking-[0.02em] gap-2.5",
};

/**
 * Reusable accessible Button supporting native <button>, Next/anchor links, and optional magnetic hover.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  download,
  target,
  rel,
  type = "button",
  disabled = false,
  magnetic = false,
  onClick,
  leftIcon,
  rightIcon,
  className,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "btn-editorial group inline-flex items-center justify-center rounded-[var(--radius-pill)] border font-semibold",
    "transition-[transform,box-shadow,background-color,border-color,color] duration-250 ease-[var(--ease-smooth)]",
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const content = (
    <>
      {leftIcon && (
        <span className="inline-flex shrink-0 items-center transition-transform duration-200 group-hover:scale-105">
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex shrink-0 items-center transition-transform duration-200 group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      )}
    </>
  );

  let element: ReactNode;

  if (href) {
    const isSpecialProtocol =
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#") ||
      Boolean(download) ||
      isExternalUrl(href);

    if (isSpecialProtocol) {
      element = (
        <a
          href={href}
          download={download}
          target={target}
          rel={target === "_blank" ? rel ?? "noreferrer noopener" : rel}
          onClick={onClick}
          aria-label={ariaLabel}
          className={classes}
        >
          {content}
        </a>
      );
    } else {
      element = (
        <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
          {content}
        </Link>
      );
    }
  } else {
    element = (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        aria-label={ariaLabel}
        className={cn("cursor-pointer", classes)}
      >
        {content}
      </button>
    );
  }

  return magnetic ? <Magnetic>{element}</Magnetic> : element;
}
