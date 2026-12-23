"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Compass,
  Database,
  FileSpreadsheet,
  FileText,
  Maximize2,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useMounted } from "@/hooks/useMounted";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { experienceItems } from "@/data/portfolio";
import type { HackathonPhoto } from "@/types/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ROLE_VISUALS = {
  "hospitality-head": {
    icon: Users,
    accent: "coral",
    kicker: "Leadership · Student Council",
  },
  "documentation-head": {
    icon: FileText,
    accent: "violet",
    kicker: "Leadership · University",
  },
  "navigene-intern": {
    icon: FileSpreadsheet,
    accent: "cyan",
    kicker: "Internship · Industry",
  },
} as const;

/**
 * Interactive 3D Experience & Leadership Environment:
 * Displays distinct floating role selectors and genuine separate photo galleries
 * (with fullscreen lightbox) for Hospitality Head and Documentation Head.
 */
export function ExperienceLeadershipWorld() {
  const sectionRef = useRef<HTMLElement>(null);
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();
  const [selectedId, setSelectedId] = useState<string>(experienceItems[0]?.id ?? "hospitality-head");
  const [lightbox, setLightbox] = useState<HackathonPhoto | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const active = experienceItems.find((i) => i.id === selectedId) ?? experienceItems[0];
  const meta = ROLE_VISUALS[active.id as keyof typeof ROLE_VISUALS] ?? ROLE_VISUALS["navigene-intern"];
  const ActiveIcon = meta.icon;

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="section exp-world-section exp-3d-section"
      aria-label="Experience and Leadership"
    >
      <div className="exp-inner">
        <header className="section-header-clean">
          <h2>Leading teams &amp; organizing systems</h2>
          <p>
            Select any role to view my responsibilities, progression, and genuine event photographs.
          </p>
        </header>

        <span id="leadership" className="sr-only" aria-hidden="true" />

        <div className="exp-world-grid">
          {/* Role Selector Cards with Scroll-Drawing 3D Timeline Rail */}
          <div className="exp-objects-stage" role="tablist" aria-label="Experience and leadership roles">
            <span className="exp-timeline-rail" aria-hidden="true">
              <motion.span
                className="exp-timeline-scroll-fill"
                style={reduceMotion ? { scaleY: 1 } : { scaleY: railScale, transformOrigin: "top" }}
              />
              <motion.i
                className="exp-timeline-pulse"
                animate={
                  reduceMotion
                    ? { top: `${Math.max(0, experienceItems.findIndex((x) => x.id === selectedId)) * 33.3 + 12}%` }
                    : {
                        top: `${Math.max(0, experienceItems.findIndex((x) => x.id === selectedId)) * 33.3 + 12}%`,
                        scale: [1, 1.35, 1],
                      }
                }
                transition={{
                  top: { type: "spring", stiffness: 260, damping: 24 },
                  scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                }}
              />
            </span>
            {experienceItems.map((item, idx) => {
              const info = ROLE_VISUALS[item.id as keyof typeof ROLE_VISUALS] ?? ROLE_VISUALS["navigene-intern"];
              const Icon = info.icon;
              const isSelected = item.id === selectedId;
              const isLeadership = item.kind === "leadership";

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                  whileHover={reduceMotion ? undefined : { y: -7, scale: 1.025, rotateX: 3, rotateY: -3 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className={cn(
                    "exp-object-card",
                    `exp-accent-${info.accent}`,
                    isLeadership ? "is-leadership" : "is-internship",
                    isSelected && "is-selected"
                  )}
                >
                  <span className="exp-obj-emblem" aria-hidden="true">
                    <Icon size={22} />
                  </span>

                  <div className="exp-obj-copy">
                    <span className="exp-obj-kind">
                      {isLeadership ? <Sparkles size={10} aria-hidden="true" /> : <Briefcase size={10} aria-hidden="true" />}
                      {isLeadership ? "Leadership" : "Internship"}
                    </span>
                    <strong>{item.role}</strong>
                    <small>{item.period}</small>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Role Spotlight Panel + Distinct Photo Gallery */}
          <div className="exp-stage-display">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0, rotateY: -6, scale: 0.97, y: 10 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, rotateY: 6, scale: 0.97, y: -8 }}
                transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                className={cn("exp-spotlight-card", `exp-accent-${meta.accent}`)}
              >
                <div className="exp-sculpture-mini" aria-hidden="true">
                  <div className={cn("exp-mini-orbit", !reduceMotion && "is-spin")} />
                  <div className={cn("exp-mini-orbit is-alt", !reduceMotion && "is-spin-rev")} />
                  <div className="exp-mini-core">
                    {active.id === "navigene-intern" ? (
                      <Database size={26} />
                    ) : active.id === "documentation-head" ? (
                      <Compass size={26} />
                    ) : (
                      <ActiveIcon size={26} />
                    )}
                  </div>
                </div>

                <div className="exp-spot-meta">
                  <span className="exp-spot-kicker">{meta.kicker}</span>
                  <span className="exp-spot-period">
                    <Calendar size={12} aria-hidden="true" />
                    {active.period}
                  </span>
                </div>

                <h3>{active.role}</h3>
                <p className="exp-spot-org">{active.organization}</p>

                {active.journeyNote && (
                  <p className="exp-journey-pill">{active.journeyNote}</p>
                )}

                <div className="exp-spot-divider" aria-hidden="true" />

                <ul className="exp-spot-list">
                  {active.highlights.map((line) => (
                    <li key={line}>
                      <span className="exp-spot-dot" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                {active.photos && active.photos.length > 0 ? (
                  <div
                    className="exp-photo-gallery"
                    data-count={active.photos.length}
                    role="list"
                    aria-label={`${active.role} photographs`}
                  >
                    {active.photos.map((photo) => (
                      <button
                        key={photo.src}
                        type="button"
                        role="listitem"
                        onClick={() => setLightbox(photo)}
                        className="exp-photo-tile"
                        aria-label={`Expand: ${photo.caption}`}
                      >
                        <div className="exp-photo-frame">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            width={600}
                            height={450}
                            loading="lazy"
                            className="exp-photo-img"
                          />
                          <span className="exp-photo-zoom" aria-hidden="true">
                            <Maximize2 size={12} />
                          </span>
                        </div>
                        <span className="exp-photo-cap">{photo.caption}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="exp-sheet-preview" aria-hidden="true">
                    <div className="exp-sheet-bar">
                      <FileSpreadsheet size={12} />
                      <span>Structured Records · Microsoft Excel</span>
                    </div>
                    <div className="exp-sheet-cells">
                      <span /><span /><span /><span />
                      <span /><span /><span /><span />
                    </div>
                  </div>
                )}
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightbox && (
              <motion.div
                className="project-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={lightbox.caption}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                onClick={() => setLightbox(null)}
              >
                <button
                  type="button"
                  className="lightbox-close-btn"
                  onClick={() => setLightbox(null)}
                  aria-label="Close enlarged photograph"
                >
                  <X size={20} />
                </button>
                <div className="lightbox-img-shell" onClick={(e) => e.stopPropagation()}>
                  <Image
                    src={lightbox.src}
                    alt={lightbox.alt}
                    width={1440}
                    height={1080}
                    className="lightbox-img"
                  />
                  <p className="lightbox-caption">{lightbox.caption}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
