"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useMounted } from "@/hooks/useMounted";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

/**
 * Accessible light/dark theme toggle with smooth icon swap and cross-tab synchronization.
 */
export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();
  const { isDark, toggleTheme } = useTheme();

  const activeDark = mounted && isDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={activeDark}
      aria-label={`Switch to ${activeDark ? "light" : "dark"} theme`}
      title={`Switch to ${activeDark ? "light" : "dark"} theme`}
      className={cn(
        showLabel
          ? "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          : "icon-button",
        className
      )}
    >
      <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activeDark ? "sun" : "moon"}
            initial={reduceMotion ? false : { rotate: -45, opacity: 0, scale: 0.65 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { rotate: 45, opacity: 0, scale: 0.65 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center justify-center"
          >
            {activeDark ? <Sun size={16} /> : <Moon size={16} />}
          </motion.span>
        </AnimatePresence>
      </span>
      {showLabel && (
        <span className="hidden whitespace-nowrap sm:inline">
          {activeDark ? "Light mode" : "Dark mode"}
        </span>
      )}
    </button>
  );
}
