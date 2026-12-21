import type { Variants } from "framer-motion";

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const SPRING_GENTLE = {
  type: "spring" as const,
  stiffness: 180,
  damping: 24,
  mass: 0.9,
};

export const SPRING_TILT = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
  mass: 0.6,
};

export const SPRING_MAGNETIC = {
  type: "spring" as const,
  stiffness: 280,
  damping: 20,
  mass: 0.45,
};

export const SPRING_SPOTLIGHT = {
  type: "spring" as const,
  stiffness: 140,
  damping: 28,
  mass: 0.8,
};

export const PERSPECTIVE_STAGE = 1000;

export const TILT_DEFAULTS = {
  maxTiltDeg: 7,
  hoverScale: 1.015,
  perspective: PERSPECTIVE_STAGE,
} as const;

export const revealUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_SMOOTH },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.18, ease: "easeIn" } },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: 12,
    scale: 0.98,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

export const journeyCardVariants: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.26, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    transition: { duration: 0.16, ease: "easeIn" },
  },
};
