"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export interface PortalOrigin {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * 3D Laptop Portal transition:
 * Zooms smoothly from the laptop avatar polaroid toward its screen,
 * jumps directly to #projects at peak zoom, then dissolves cleanly so
 * scrolling is never blocked and the user lands inside Projects.
 */
export function LaptopPortalOverlay({
  active,
  origin,
  onArrive,
  onComplete,
}: {
  active: boolean;
  origin: PortalOrigin | null;
  onArrive: () => void;
  onComplete: () => void;
}) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();

  useEffect(() => {
    if (!active) return;

    if (reduceMotion) {
      onArrive();
      onComplete();
      return;
    }

    const arriveTimer = window.setTimeout(() => {
      onArrive();
    }, 340);

    const endTimer = window.setTimeout(() => {
      onComplete();
    }, 700);

    return () => {
      window.clearTimeout(arriveTimer);
      window.clearTimeout(endTimer);
    };
  }, [active, reduceMotion, onArrive, onComplete]);

  if (!mounted || reduceMotion) return null;

  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  // Fallback origin centered cleanly if triggered before measuring
  const box = origin ?? {
    left: vw * 0.5 - 160,
    top: vh * 0.5 - 160,
    width: 320,
    height: 320,
  };

  // Focus toward the laptop screen inside the square avatar (~50% x, 58% y)
  const originCenterX = box.left + box.width * 0.5;
  const originCenterY = box.top + box.height * 0.58;
  const startDx = originCenterX - vw * 0.5;
  const startDy = originCenterY - vh * 0.5;
  const startScale = Math.max(0.28, Math.min(0.65, box.width / Math.min(vw, vh)));

  return createPortal(
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          className="laptop-portal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, times: [0, 0.22, 0.55, 1], ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="laptop-portal-frame"
            initial={{
              x: startDx,
              y: startDy,
              scale: startScale,
              opacity: 0.92,
              borderRadius: "14px",
            }}
            animate={{
              x: [startDx, 0, 0],
              y: [startDy, 0, 0],
              scale: [startScale, 2.35, 3.1],
              opacity: [0.95, 1, 0],
              borderRadius: ["14px", "20px", "0px"],
            }}
            transition={{ duration: 0.7, times: [0, 0.5, 1], ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/images/avatar/priyanka-dev-avatar.jpg"
              alt=""
              width={1024}
              height={1024}
              className="laptop-portal-img"
            />
            <span className="laptop-portal-aperture" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
