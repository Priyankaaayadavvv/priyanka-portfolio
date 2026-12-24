"use client";

import { useRef, useState, type PointerEvent, type SyntheticEvent } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, GitBranch, Mail, MapPin, RotateCw } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Prevents the parent drag gesture from swallowing clicks/taps on buttons & links. */
function stopDrag(event: SyntheticEvent) {
  event.stopPropagation();
}

/**
 * Tactile 3D Holographic ID Card hanging on a woven fabric lanyard:
 * - Square polaroid-style photo frame displaying FULL priyanka.jpg (object-fit: contain, zero crop/stretch).
 * - Subtle holographic foil shine & 3D tilt follow cursor/finger across the card body
 *   ONLY (clipped inside an inner sheen wrapper behind the opaque polaroid mat).
 * - Reliable two-way flip by mouse, touch, and keyboard:
 *   * Hidden face immediately gets pointer-events: none + visibility midpoint switch.
 *   * Interactive controls stop drag pointer capture so dragging never blocks flipping.
 *   * Works cleanly under prefers-reduced-motion via instant face swap.
 */
export function LanyardIdCard() {
  const reduceMotion = useReducedMotionSafe();
  const [flipped, setFlipped] = useState(false);
  const [isTilting, setIsTilting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 180, damping: 24, mass: 0.55 });
  const sy = useSpring(py, { stiffness: 180, damping: 24, mass: 0.55 });

  const tiltX = useTransform(sy, [0, 1], [7, -7]);
  const tiltY = useTransform(sx, [0, 1], [-8, 8]);

  const gx = useTransform(sx, [0, 1], ["0%", "100%"]);
  const gy = useTransform(sy, [0, 1], ["0%", "100%"]);
  const holoAngle = useTransform(sx, [0, 1], [108, 152]);
  const holoBand = useMotionTemplate`radial-gradient(240px circle at ${gx} ${gy}, rgba(255,255,255,0.42), rgba(140,158,255,0.22) 28%, rgba(94,234,212,0.18) 52%, rgba(255,152,188,0.16) 72%, transparent 86%)`;
  const foilSweep = useMotionTemplate`linear-gradient(${holoAngle}deg, transparent 22%, rgba(255,255,255,0.34) 46%, rgba(166,184,255,0.26) 52%, rgba(126,238,214,0.22) 58%, transparent 78%)`;

  function updatePointer(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    px.set(nx);
    py.set(ny);
    setIsTilting(true);
  }

  function resetPointer() {
    px.set(0.5);
    py.set(0.5);
    setIsTilting(false);
  }

  return (
    <div className="lanyard-scene">
      <span className="lanyard-pin" aria-hidden="true" />

      <motion.div
        className="lanyard-pendulum"
        animate={reduceMotion ? { rotateZ: 0 } : { rotateZ: [-2, 2, -2] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 6.8, repeat: Infinity, ease: "easeInOut" }
        }
        drag={!reduceMotion}
        dragSnapToOrigin
        dragElastic={0.24}
        dragConstraints={{ left: -34, right: 34, top: -6, bottom: 36 }}
        whileDrag={{ cursor: "grabbing", scale: 1.02 }}
      >
        <div className="lanyard-strap" aria-hidden="true">
          <span className="strap-half strap-l" />
          <span className="strap-half strap-r" />
        </div>
        <div className="lanyard-clip" aria-hidden="true">
          <span className="clip-ring" />
          <span className="clip-bar" />
        </div>

        <div
          ref={cardRef}
          className={cn(
            "lanyard-card-perspective",
            isTilting && "is-tilting",
            flipped && "is-flipped-state"
          )}
          onPointerMove={updatePointer}
          onPointerEnter={updatePointer}
          onPointerLeave={resetPointer}
          onPointerCancel={resetPointer}
        >
          <motion.div
            className="lanyard-tilt-shell"
            style={
              reduceMotion
                ? undefined
                : { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }
            }
          >
            <motion.div
              className={cn(
                "lanyard-card-inner",
                flipped && "is-flipped",
                reduceMotion && "is-reduced-motion"
              )}
              animate={reduceMotion ? undefined : { rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front Face */}
              <div
                className={cn(
                  "lanyard-face lanyard-front",
                  flipped ? "is-hidden-face" : "is-active-face"
                )}
                aria-hidden={flipped}
                style={{ pointerEvents: flipped ? "none" : "auto" }}
              >
                {!reduceMotion && (
                  <span className="lanyard-sheen-clip" aria-hidden="true">
                    <motion.span
                      className="lanyard-holo-layer"
                      style={{ background: holoBand }}
                    />
                    <motion.span
                      className="lanyard-foil-layer"
                      style={{ background: foilSweep }}
                    />
                  </span>
                )}

                <span className="lanyard-slot" aria-hidden="true" />
                <div className="lanyard-top-band">
                  <span>Developer Pass</span>
                  <span className="lanyard-holo-chip">2024–28</span>
                </div>

                <div className="lanyard-polaroid-frame">
                  <div className="lanyard-photo-well">
                    <Image
                      src={personalProfile.portraitPath}
                      alt={personalProfile.fullName}
                      width={672}
                      height={605}
                      loading="lazy"
                      draggable={false}
                      className="lanyard-photo"
                    />
                  </div>
                </div>

                <div className="lanyard-id-copy">
                  <strong>{personalProfile.fullName}</strong>
                  <span>{personalProfile.identity}</span>
                  <p className="lanyard-loc">
                    <MapPin size={12} aria-hidden="true" />
                    <span>{personalProfile.location}</span>
                  </p>
                </div>

                <button
                  type="button"
                  className="lanyard-flip-btn"
                  onPointerDown={stopDrag}
                  onMouseDown={stopDrag}
                  onTouchStart={stopDrag}
                  onClick={() => setFlipped(true)}
                  disabled={flipped}
                  tabIndex={flipped ? -1 : 0}
                  aria-expanded={flipped}
                  aria-label="Flip ID card to view links"
                >
                  <RotateCw size={13} aria-hidden="true" />
                  <span>Flip for links</span>
                </button>
              </div>

              {/* Back Face */}
              <div
                className={cn(
                  "lanyard-face lanyard-back",
                  flipped ? "is-active-face" : "is-hidden-face"
                )}
                aria-hidden={!flipped}
                style={{ pointerEvents: flipped ? "auto" : "none" }}
              >
                {!reduceMotion && (
                  <span className="lanyard-sheen-clip" aria-hidden="true">
                    <motion.span
                      className="lanyard-holo-layer"
                      style={{ background: holoBand }}
                    />
                  </span>
                )}

                <span className="lanyard-slot" aria-hidden="true" />
                <div className="lanyard-back-head">
                  <strong>{personalProfile.fullName}</strong>
                  <span>{personalProfile.location}</span>
                </div>

                <div className="lanyard-links-list">
                  <a
                    href={`mailto:${personalProfile.email}`}
                    className="lanyard-link-item"
                    onPointerDown={stopDrag}
                    onMouseDown={stopDrag}
                    onTouchStart={stopDrag}
                    tabIndex={flipped ? 0 : -1}
                  >
                    <Mail size={14} aria-hidden="true" />
                    <span>{personalProfile.email}</span>
                  </a>

                  <a
                    href={personalProfile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="lanyard-link-item"
                    onPointerDown={stopDrag}
                    onMouseDown={stopDrag}
                    onTouchStart={stopDrag}
                    tabIndex={flipped ? 0 : -1}
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>

                  <a
                    href={personalProfile.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="lanyard-link-item"
                    onPointerDown={stopDrag}
                    onMouseDown={stopDrag}
                    onTouchStart={stopDrag}
                    tabIndex={flipped ? 0 : -1}
                  >
                    <GitBranch size={14} aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  className="lanyard-flip-btn"
                  onPointerDown={stopDrag}
                  onMouseDown={stopDrag}
                  onTouchStart={stopDrag}
                  onClick={() => setFlipped(false)}
                  disabled={!flipped}
                  tabIndex={flipped ? 0 : -1}
                  aria-expanded={flipped}
                  aria-label="Flip ID card back to photo"
                >
                  <RotateCw size={13} aria-hidden="true" />
                  <span>Flip back</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
