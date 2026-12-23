"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Interactive 3D Envelope Portal inside Contact.
 * When a Web3Forms message genuinely succeeds (sentCount increments),
 * the letter tucks in, the flap seals, and the envelope flies off smoothly!
 */
export function GlassContactPortal({ sentCount = 0 }: { sentCount?: number }) {
  const reduceMotion = useReducedMotionSafe();
  const [open, setOpen] = useState(false);
  const [flying, setFlying] = useState(false);

  useEffect(() => {
    if (sentCount <= 0 || reduceMotion) return;
    const start = window.setTimeout(() => {
      setOpen(false);
      setFlying(true);
    }, 0);
    const reset = window.setTimeout(() => setFlying(false), 2600);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(reset);
    };
  }, [sentCount, reduceMotion]);

  return (
    <div
      className={cn("contact-portal-wrap", open && "is-open", flying && "is-flying")}
      onMouseEnter={() => !flying && setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {flying && (
        <div className="env-delivered-stamp" role="status" aria-live="polite">
          <CheckCircle2 size={15} aria-hidden="true" />
          <span>Dispatched!</span>
        </div>
      )}

      <motion.div
        className="contact-envelope-3d"
        animate={
          flying
            ? { x: 260, y: -180, rotateZ: 26, scale: 0.58, opacity: 0 }
            : { x: 0, y: 0, rotateZ: 0, scale: 1, opacity: 1 }
        }
        transition={{ duration: flying ? 0.95 : 0.45, ease: EASE_EDITORIAL }}
      >
        {/* Emerging letter card */}
        <motion.div
          className="env-letter"
          animate={
            reduceMotion
              ? undefined
              : open && !flying
                ? { y: -34, scale: 1.03, rotateX: 0 }
                : { y: 4, scale: 0.96, rotateX: 4 }
          }
          transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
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
            <span>
              <MapPin size={11} aria-hidden="true" />
              {personalProfile.location}
            </span>
          </div>
        </motion.div>

        {/* Front envelope pocket */}
        <button
          type="button"
          onClick={() => !flying && setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Fold contact envelope" : "Open contact envelope"}
          className="env-front-pocket"
        >
          <motion.span
            className="env-flap"
            aria-hidden="true"
            animate={reduceMotion ? undefined : open && !flying ? { rotateX: 165 } : { rotateX: 0 }}
            transition={{ duration: 0.46, ease: EASE_EDITORIAL }}
          />
          <span className="env-seal" aria-hidden="true">PY</span>
          <span className="env-hint">
            {open ? "Open · Say hello" : "Tap or hover envelope"}
          </span>
        </button>
      </motion.div>
    </div>
  );
}
