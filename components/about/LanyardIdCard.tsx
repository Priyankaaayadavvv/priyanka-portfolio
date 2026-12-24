"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, GitBranch, Mail, MapPin, RotateCw } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Tactile 3D Holographic ID Card hanging on a woven fabric lanyard:
 * - Square polaroid-style photo frame displaying FULL priyanka.jpg (object-fit: contain, zero crop/stretch).
 * - Sized generously so Priyanka's face is crisp and clear on both desktop and mobile.
 * - Subtle holographic foil shine & 3D tilt respond to cursor and finger movement across the card body
 *   ONLY (layered strictly behind the opaque polaroid mat so the photo is never washed out).
 * - Pendulum sway, playful spring-back drag, and 180° flip between front and contact links back.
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

  // Subtle depth tilt following cursor or touch
  const tiltX = useTransform(sy, [0, 1], [7, -7]);
  const tiltY = useTransform(sx, [0, 1], [-8, 8]);

  // Moving holographic prism band + soft specular glint (on card body outside photo)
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
      {/* Anchor pin on top */}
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
        {/* Woven lanyard strap + metal clip */}
        <div className="lanyard-strap" aria-hidden="true">
          <span className="strap-half strap-l" />
          <span className="strap-half strap-r" />
        </div>
        <div className="lanyard-clip" aria-hidden="true">
          <span className="clip-ring" />
          <span className="clip-bar" />
        </div>

        {/* Flippable Holographic 3D Badge */}
        <div
          ref={cardRef}
          className={cn("lanyard-card-perspective", isTilting && "is-tilting")}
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
              className={cn("lanyard-card-inner", flipped && "is-flipped")}
              animate={reduceMotion ? undefined : { rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front Face */}
              <div className="lanyard-face lanyard-front" aria-hidden={flipped}>
                {/* Holographic shine strictly behind the opaque polaroid mat */}
                {!reduceMotion && (
                  <>
                    <motion.span
                      aria-hidden="true"
                      className="lanyard-holo-layer"
                      style={{ background: holoBand }}
                    />
                    <motion.span
                      aria-hidden="true"
                      className="lanyard-foil-layer"
                      style={{ background: foilSweep }}
                    />
                  </>
                )}

                <span className="lanyard-slot" aria-hidden="true" />
                <div className="lanyard-top-band">
                  <span>Developer Pass</span>
                  <span className="lanyard-holo-chip">2024–28</span>
                </div>

                {/* Square polaroid-style frame: full priyanka.jpg, zero crop, zero stretch */}
                <div className="lanyard-polaroid-frame">
                  <div className="lanyard-photo-well">
                    <Image
                      src={personalProfile.portraitPath}
                      alt={personalProfile.fullName}
                      width={672}
                      height={605}
                      loading="lazy"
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
                  onClick={() => setFlipped(true)}
                  tabIndex={flipped ? -1 : 0}
                >
                  <RotateCw size={13} aria-hidden="true" />
                  <span>Flip for links</span>
                </button>
              </div>

              {/* Back Face */}
              <div className="lanyard-face lanyard-back" aria-hidden={!flipped}>
                {!reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="lanyard-holo-layer"
                    style={{ background: holoBand }}
                  />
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
                  onClick={() => setFlipped(false)}
                  tabIndex={flipped ? 0 : -1}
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
