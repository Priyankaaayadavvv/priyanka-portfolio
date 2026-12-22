"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Interactive 3D translucent glass envelope / communication portal inside Contact.
 */
export function GlassContactPortal() {
  const reduceMotion = useReducedMotionSafe();
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn("contact-portal-wrap", open && "is-open")}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="contact-envelope-3d">
        <div className="env-back-glow" aria-hidden="true" />

        {/* Emerging pearlescent letter card */}
        <motion.div
          className="env-letter"
          animate={
            reduceMotion
              ? undefined
              : open
                ? { y: -34, scale: 1.03, rotateX: 0 }
                : { y: 4, scale: 0.96, rotateX: 4 }
          }
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        >
          <span className="env-letter-kicker">
            <Send size={11} aria-hidden="true" />
            Direct Line
          </span>
          <strong>{personalProfile.fullName}</strong>
          <a href={`mailto:${personalProfile.email}`} className="env-letter-link">
            <Mail size={13} aria-hidden="true" />
            <span>{personalProfile.email}</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <div className="env-letter-meta">
            {/* <span>
              <Phone size={11} aria-hidden="true" />
              {personalProfile.phone}
            </span> */}
            <span>
              <MapPin size={11} aria-hidden="true" />
              {personalProfile.location}
            </span>
          </div>
        </motion.div>

        {/* Front glass envelope pocket */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Fold contact envelope" : "Open contact envelope"}
          className="env-front-pocket"
        >
          <motion.span
            className="env-flap"
            aria-hidden="true"
            animate={reduceMotion ? undefined : open ? { rotateX: 165 } : { rotateX: 0 }}
            transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
          />
          <span className="env-seal" aria-hidden="true">PY</span>
          <span className="env-hint">
            {open ? "Open · Say hello" : "Tap or hover envelope"}
          </span>
        </button>
      </div>
    </div>
  );
}
