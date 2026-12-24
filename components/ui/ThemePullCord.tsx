"use client";

import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useMounted } from "@/hooks/useMounted";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useTheme } from "@/hooks/useTheme";

const PULL_THRESHOLD = 34;

/**
 * 3D Hanging Rope Pull Cord Theme Switch:
 * - Hangs cleanly from the top-right corner outside the navigation links & mobile menu.
 * - Dragging down stretches the braided cord and releases with an elastic spring bounce.
 * - Also works via click, tap, and keyboard (Enter/Space).
 * - Triggers a smooth radial light wave spreading from the cord position on theme flip.
 */
export function ThemePullCord() {
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();
  const { isDark, toggleTheme } = useTheme();
  const activeDark = mounted && isDark;

  const pullRaw = useMotionValue(0);
  const pullY = useSpring(pullRaw, { stiffness: 280, damping: 14, mass: 0.9 });
  const ropeScaleY = useTransform(pullY, [0, 80], [1, 2.05]);
  const knobRotate = useTransform(pullY, [0, 80], [0, -10]);

  const [dragging, setDragging] = useState(false);
  const [wave, setWave] = useState<{ id: number; toDark: boolean } | null>(null);
  const startYRef = useRef<number | null>(null);
  const movedRef = useRef(0);
  const waveIdRef = useRef(0);

  function triggerSwitch() {
    const nextDark = !activeDark;
    if (!reduceMotion) {
      waveIdRef.current += 1;
      const id = waveIdRef.current;
      setWave({ id, toDark: nextDark });
      window.setTimeout(() => {
        setWave((prev) => (prev?.id === id ? null : prev));
      }, 680);
      // Snap-stretch bounce feedback
      pullRaw.set(42);
      window.setTimeout(() => pullRaw.set(0), 110);
    }
    toggleTheme();
  }

  function handlePointerDown(e: PointerEvent<HTMLButtonElement>) {
    startYRef.current = e.clientY;
    movedRef.current = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: PointerEvent<HTMLButtonElement>) {
    if (startYRef.current === null || reduceMotion) return;
    const dy = Math.max(0, Math.min(72, e.clientY - startYRef.current));
    movedRef.current = Math.max(movedRef.current, dy);
    pullRaw.set(dy);
  }

  function handlePointerUp(e: PointerEvent<HTMLButtonElement>) {
    if (startYRef.current === null) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const pulled = movedRef.current;
    startYRef.current = null;
    setDragging(false);
    pullRaw.set(0);

    // Switch on full pull OR simple click/tap
    if (pulled >= PULL_THRESHOLD || pulled < 8) {
      triggerSwitch();
    }
  }

  return (
    <>
      {/* Smooth radial light-spread wave expanding from the cord anchor */}
      <AnimatePresence>
        {wave && (
          <motion.div
            key={wave.id}
            aria-hidden="true"
            className={`cord-light-wave ${wave.toDark ? "to-dark" : "to-light"}`}
            initial={{ clipPath: "circle(0% at calc(100% - 34px) 0px)", opacity: 0.72 }}
            animate={{ clipPath: "circle(155% at calc(100% - 34px) 0px)", opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>

      {/* Hanging 3D Pull Cord */}
      <div className="pull-cord-anchor">
        <span className="pull-cord-mount" aria-hidden="true" />
        <motion.div
          className="pull-cord-rope"
          style={reduceMotion ? undefined : { scaleY: ropeScaleY, transformOrigin: "top center" }}
          aria-hidden="true"
        />
        <motion.button
          type="button"
          className={`pull-cord-knob ${dragging ? "is-dragging" : ""} ${activeDark ? "is-dark" : "is-light"}`}
          style={reduceMotion ? undefined : { y: pullY, rotateZ: knobRotate }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              triggerSwitch();
            }
          }}
          aria-pressed={activeDark}
          aria-label={`Pull cord to switch to ${activeDark ? "light" : "dark"} theme`}
          title={`Switch to ${activeDark ? "light" : "dark"} theme`}
        >
          <span className="pull-cord-ferrule" aria-hidden="true" />
          <span className="pull-cord-bead">
            {activeDark ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
          </span>
        </motion.button>
      </div>
    </>
  );
}
