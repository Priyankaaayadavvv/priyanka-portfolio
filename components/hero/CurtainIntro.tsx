"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

type IntroPhase = "closed" | "parting" | "avatar" | "zoom" | "done";

export interface CurtainIntroProps {
  onStartIntroAudio: () => void;
  onSkipIntro: () => void;
}

/**
 * 3D Stage Curtain Intro:
 * - Shows on every fresh page load (never hides behind sessionStorage).
 * - Clicking "Open my portfolio" immediately triggers /audio/intro.mp3 directly
 *   from the user gesture (no separate listen button needed).
 * - Pressing "Skip intro" or Escape closes the curtain with zero audio playback.
 * - Uses existing priyanka-dev-avatar.jpg (seated with her laptop).
 * - Total visual transition under 3 seconds (~2.7s) after click.
 */
export function CurtainIntro({ onStartIntroAudio, onSkipIntro }: CurtainIntroProps) {
  const reduceMotion = useReducedMotionSafe();
  const [phase, setPhase] = useState<IntroPhase>("closed");
  const timersRef = useRef<number[]>([]);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  const skipAll = useCallback(() => {
    clearTimers();
    onSkipIntro();
    setPhase("done");
  }, [clearTimers, onSkipIntro]);

  useEffect(() => {
    if (phase === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (phase === "closed") {
      openBtnRef.current?.focus();
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        skipAll();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, skipAll]);

  useEffect(() => clearTimers, [clearTimers]);

  function handleOpen() {
    if (phase !== "closed") return;
    // Direct user gesture triggers /audio/intro.mp3 immediately
    onStartIntroAudio();

    if (reduceMotion) {
      clearTimers();
      setPhase("done");
      return;
    }

    setPhase("parting");
    timersRef.current.push(
      window.setTimeout(() => setPhase("avatar"), 650),
      window.setTimeout(() => setPhase("zoom"), 2150),
      window.setTimeout(() => setPhase("done"), 2700)
    );
  }

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className={`curtain-overlay phase-${phase}`}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio introduction"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "zoom" ? 0 : 1, scale: phase === "zoom" ? 1.08 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: phase === "zoom" ? 0.55 : 0.3, ease: EASE_EDITORIAL }}
        >
          {/* Left & Right Pleated 3D Curtains */}
          <div className="curtain-stage" aria-hidden="true">
            <motion.div
              className="curtain-panel curtain-left"
              animate={{
                x: phase === "closed" ? "0%" : "-102%",
                rotateY: phase === "closed" ? 0 : -24,
              }}
              transition={{ duration: 0.92, ease: EASE_EDITORIAL }}
            >
              <span className="curtain-edge-trim" />
            </motion.div>

            <motion.div
              className="curtain-panel curtain-right"
              animate={{
                x: phase === "closed" ? "0%" : "102%",
                rotateY: phase === "closed" ? 0 : 24,
              }}
              transition={{ duration: 0.92, ease: EASE_EDITORIAL }}
            >
              <span className="curtain-edge-trim" />
            </motion.div>
          </div>

          {/* Closed State Primary CTA */}
          <AnimatePresence>
            {phase === "closed" && (
              <motion.div
                className="curtain-center-cta"
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, y: -12 }}
                transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
              >
                <span className="curtain-monogram" aria-hidden="true">PY</span>
                <p className="curtain-brand">{personalProfile.fullName}</p>
                <button
                  ref={openBtnRef}
                  type="button"
                  onClick={handleOpen}
                  className="curtain-open-btn"
                >
                  <span>Open my portfolio</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Avatar Reveal (seated with laptop) + Short Intro Speech Bubble */}
          <AnimatePresence>
            {(phase === "avatar" || phase === "zoom") && (
              <motion.div
                className="curtain-reveal-stage"
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{
                  opacity: 1,
                  scale: phase === "zoom" ? 1.18 : 1,
                  y: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
              >
                <div className="curtain-avatar-frame">
                  <Image
                    src="/images/avatar/priyanka-dev-avatar.jpg"
                    alt="3D illustration of Priyanka Yadav seated with her laptop"
                    width={512}
                    height={512}
                    priority
                    className="curtain-avatar-img"
                  />
                </div>

                <motion.div
                  className="curtain-speech-bubble"
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.14, ease: EASE_EDITORIAL }}
                >
                  <p>
                    Hi, my name is <strong>Priyanka Yadav</strong>. Welcome to my portfolio!
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Always-visible Skip button (no audio plays if clicked) */}
          <button
            type="button"
            onClick={skipAll}
            className="curtain-skip-btn"
          >
            <span>Skip intro</span>
            <X size={14} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
