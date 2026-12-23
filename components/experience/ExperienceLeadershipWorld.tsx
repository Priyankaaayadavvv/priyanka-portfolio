"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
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
 * 3D Experience Folio — Turning Pages Between Roles:
 * Selecting a role or clicking Previous/Next turns a hinged 3D page around its
 * left spine while preserving all genuine event photographs & fullscreen lightbox.
 */
export function ExperienceLeadershipWorld() {
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [turnDir, setTurnDir] = useState<1 | -1>(1);
  const [lightbox, setLightbox] = useState<HackathonPhoto | null>(null);

  const active = experienceItems[selectedIdx] ?? experienceItems[0];
  const meta = ROLE_VISUALS[active.id as keyof typeof ROLE_VISUALS] ?? ROLE_VISUALS["navigene-intern"];
  const ActiveIcon = meta.icon;

  function goToPage(nextIdx: number) {
    const safe = ((nextIdx % experienceItems.length) + experienceItems.length) % experienceItems.length;
    setTurnDir(safe >= selectedIdx ? 1 : -1);
    setSelectedIdx(safe);
  }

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
      id="experience"
      className="section exp-world-section exp-folio-section"
      aria-label="Experience and Leadership"
    >
      <div className="exp-inner">
        <header className="section-header-clean">
          <h2>Leading teams &amp; organizing systems</h2>
          <p>
            Turn between role pages to view my responsibilities, progression, and genuine event photographs.
          </p>
        </header>

        <span id="leadership" className="sr-only" aria-hidden="true" />

        <div className="exp-folio-layout">
          {/* Bookmark Index Tabs */}
          <div className="exp-bookmark-list" role="tablist" aria-label="Experience and leadership roles">
            {experienceItems.map((item, idx) => {
              const info = ROLE_VISUALS[item.id as keyof typeof ROLE_VISUALS] ?? ROLE_VISUALS["navigene-intern"];
              const Icon = info.icon;
              const isSelected = idx === selectedIdx;
              const isLeadership = item.kind === "leadership";

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => goToPage(idx)}
                  className={cn(
                    "exp-bookmark-tab",
                    isSelected && "is-selected"
                  )}
                >
                  <span className="exp-obj-emblem" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <div className="exp-obj-copy">
                    <span className="exp-obj-kind">
                      {isLeadership ? <Sparkles size={10} aria-hidden="true" /> : <Briefcase size={10} aria-hidden="true" />}
                      {isLeadership ? "Leadership" : "Internship"}
                    </span>
                    <strong>{item.role}</strong>
                    <small>{item.period}</small>
                  </div>
                </button>
              );
            })}

            <div className="exp-page-controls">
              <button
                type="button"
                className="exp-turn-btn"
                onClick={() => goToPage(selectedIdx - 1)}
                aria-label="Previous role page"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Prev</span>
              </button>
              <span className="exp-page-counter">
                Page {selectedIdx + 1} / {experienceItems.length}
              </span>
              <button
                type="button"
                className="exp-turn-btn"
                onClick={() => goToPage(selectedIdx + 1)}
                aria-label="Next role page"
              >
                <span>Next</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 3D Turning Folio Book Stage */}
          <div className="exp-book-stage">
            {/* Stacked paper page edges underneath */}
            <span className="exp-paper-stack stack-a" aria-hidden="true" />
            <span className="exp-paper-stack stack-b" aria-hidden="true" />
            <span className="exp-book-spine" aria-hidden="true" />

            <AnimatePresence mode="wait" custom={turnDir}>
              <motion.article
                key={active.id}
                custom={turnDir}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0.25,
                        rotateY: turnDir > 0 ? -74 : 42,
                        scale: 0.98,
                      }
                }
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: 0.15,
                        rotateY: turnDir > 0 ? 52 : -74,
                        scale: 0.97,
                      }
                }
                transition={{ duration: 0.44, ease: EASE_EDITORIAL }}
                style={{
                  transformPerspective: 1400,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                }}
                className="exp-folio-page"
              >
                <div className="exp-spot-meta">
                  <span className="exp-spot-kicker">{meta.kicker}</span>
                  <span className="exp-spot-period">
                    <Calendar size={12} aria-hidden="true" />
                    {active.period}
                  </span>
                </div>

                <div className="exp-page-title-row">
                  <span className="exp-page-badge" aria-hidden="true">
                    {active.id === "navigene-intern" ? (
                      <Database size={20} />
                    ) : active.id === "documentation-head" ? (
                      <Compass size={20} />
                    ) : (
                      <ActiveIcon size={20} />
                    )}
                  </span>
                  <div>
                    <h3>{active.role}</h3>
                    <p className="exp-spot-org">{active.organization}</p>
                  </div>
                </div>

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
