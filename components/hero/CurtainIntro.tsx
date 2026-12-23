"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

const SESSION_KEY = "portfolio-curtain-seen";

type IntroPhase = "idle" | "closed" | "parting" | "avatar" | "zoom" | "done";

/**
 * Theatrical 3D Curtain Intro:
 * - Shows once per browser session (never blocks SSR or search crawlers).
 * - User clicks "Open my portfolio" (or presses Enter/Space) to part the pleated 3D curtains.
 * - Existing avatar appears with a frosted glass speech bubble using ONLY verified site facts.
 * - View zooms cleanly into the full portfolio — total duration under 3 seconds (~2.7s) after click.
 * - Includes "Skip intro", Escape key support, and respects prefers-reduced-motion.
 */
export function CurtainIntro() {
  const reduceMotion = useReducedMotionSafe();
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const timersRef = useRef<number[]>([]);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  const finish = useCallback(() => {
    clearTimers();
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage failures in private browsing
    }
    setPhase("done");
  }, [clearTimers]);

  // Show once per session; skip automatically on reduced-motion
  useEffect(() => {
    if (reduceMotion) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      return;
    }
    const raf = requestAnimationFrame(() => {
      setPhase("closed");
    });
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  // Focus primary button and lock scroll only while overlay is visible
  useEffect(() => {
    if (phase === "idle" || phase === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (phase === "closed") {
      openBtnRef.current?.focus();
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, finish]);

  useEffect(() => clearTimers, [clearTimers]);

  function handleOpen() {
    if (phase !== "closed") return;
    setPhase("parting");
    // Total sequence after click: 2700ms (< 3 seconds)
    timersRef.current.push(
      window.setTimeout(() => setPhase("avatar"), 650),
      window.setTimeout(() => setPhase("zoom"), 2150),
      window.setTimeout(() => finish(), 2700)
    );
  }

  const visible = phase !== "idle" && phase !== "done";

  return (
    <AnimatePresence>
      {visible && (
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

          {/* Center Controls (Closed State) */}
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

          {/* Avatar Reveal + Frosted Glass Speech Bubble */}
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
                    alt="3D illustration of Priyanka Yadav"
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
                    Hi, I&apos;m <strong>Priyanka Yadav</strong> — third-year CSE student &amp;
                    full-stack developer in {personalProfile.location}.
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Always-visible Skip button */}
          <button
            type="button"
            onClick={finish}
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
