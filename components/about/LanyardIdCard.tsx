"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Mail, MapPin, RotateCw } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Tactile 3D ID Card hanging on a woven fabric lanyard:
 * - Swings gently like a physical pendulum.
 * - Drag playfully and it springs back cleanly.
 * - Click / tap / Flip button rotates 180° between photo front and contact links back.
 * - Uses ONLY existing photo, name, role, location, and links.
 */
export function LanyardIdCard() {
  const reduceMotion = useReducedMotionSafe();
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="lanyard-scene">
      {/* Anchor pin on top */}
      <span className="lanyard-pin" aria-hidden="true" />

      <motion.div
        className="lanyard-pendulum"
        animate={
          reduceMotion
            ? { rotateZ: 0 }
            : { rotateZ: [-2.2, 2.2, -2.2] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 6.4, repeat: Infinity, ease: "easeInOut" }
        }
        drag={!reduceMotion}
        dragSnapToOrigin
        dragElastic={0.28}
        dragConstraints={{ left: -40, right: 40, top: -8, bottom: 42 }}
        whileDrag={{ cursor: "grabbing", scale: 1.03 }}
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

        {/* Flippable 3D Badge */}
        <div className="lanyard-card-perspective">
          <motion.div
            className={cn("lanyard-card-inner", flipped && "is-flipped")}
            animate={reduceMotion ? undefined : { rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front Face */}
            <div className="lanyard-face lanyard-front" aria-hidden={flipped}>
              <span className="lanyard-slot" aria-hidden="true" />
              <div className="lanyard-top-band">
                <span>Developer Pass</span>
                <span>2024–28</span>
              </div>

              <div className="lanyard-photo-wrap">
                <Image
                  src={personalProfile.portraitPath}
                  alt={personalProfile.fullName}
                  width={672}
                  height={605}
                  loading="lazy"
                  className="lanyard-photo"
                />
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
        </div>
      </motion.div>
    </div>
  );
}
