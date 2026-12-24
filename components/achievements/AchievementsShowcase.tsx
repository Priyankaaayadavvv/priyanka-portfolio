"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Eye,
  MapPin,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { HackathonCaseStudyModal } from "@/components/achievements/HackathonCaseStudyModal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import {
  eventInvolvement,
  hackathonAchievements,
  hackathonCaseStudies,
} from "@/data/portfolio";
import type { HackathonAchievement, HackathonCaseStudy } from "@/types/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Dimensional Trophy Plaque / Closed Pop-Up Book standing on the 3D shelf ledge.
 */
function ShelfTrophy({
  item,
  index,
  isOpen,
  onToggleBook,
}: {
  item: HackathonAchievement;
  index: number;
  isOpen: boolean;
  onToggleBook: () => void;
}) {
  const reduceMotion = useReducedMotionSafe();

  return (
    <motion.button
      type="button"
      onClick={onToggleBook}
      initial={reduceMotion ? false : { opacity: 0.3, y: 24, rotateX: 16 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={reduceMotion ? undefined : { y: -12, scale: 1.025 }}
      whileTap={reduceMotion ? undefined : { y: -4, scale: 0.99 }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: EASE_EDITORIAL }}
      style={{ transformPerspective: 1000 }}
      className={cn(
        "shelf-trophy-plaque",
        index === 0 ? "is-gold" : "is-cobalt",
        isOpen && "is-book-open"
      )}
      aria-expanded={isOpen}
      aria-controls="achievement-popup-book"
      aria-label={`${isOpen ? "Close" : "Open"} ${item.title} pop-up book`}
    >
      <div className="trophy-cup-mount" aria-hidden="true">
        <span className="trophy-cup-halo" />
        <span className="trophy-cup-icon">
          {index === 0 ? <Trophy size={26} /> : <Award size={26} />}
        </span>
      </div>

      <span className={cn("ach-rank-pill", index === 0 && "is-amber")}>
        {item.rankBadge}
      </span>

      <h3>{item.title}</h3>
      <p className="trophy-result">{item.result}</p>

      <div className="trophy-meta">
        <span>
          <MapPin size={12} aria-hidden="true" />
          {item.location}
        </span>
      </div>

      <span className="trophy-open-cue">
        <BookOpen size={13} aria-hidden="true" />
        <span>{isOpen ? "Close pop-up book" : "Open pop-up book"}</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </span>

      <span className="trophy-base-plinth" aria-hidden="true" />
      <span className="trophy-cast-shadow" aria-hidden="true" />
    </motion.button>
  );
}

/**
 * 3D Pop-Up Book Spread displaying ONLY existing achievement text and real photographs.
 */
function AchievementPopupBook({
  achievement,
  study,
  onClose,
  onOpenFullModal,
}: {
  achievement: HackathonAchievement;
  study: HackathonCaseStudy;
  onClose: () => void;
  onOpenFullModal: () => void;
}) {
  const reduceMotion = useReducedMotionSafe();
  const [photoIdx, setPhotoIdx] = useState(0);
  const safeIdx = photoIdx < study.eventPhotos.length ? photoIdx : 0;
  const activePhoto = study.eventPhotos[safeIdx];

  return (
    <motion.div
      id="achievement-popup-book"
      className="popup-book-stage"
      role="region"
      aria-label={`${study.title} pop-up book`}
      initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 14, scale: 0.96 }}
      transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
    >
      <div className="popup-book-shell">
        <button
          type="button"
          className="popup-book-close"
          onClick={onClose}
          aria-label="Fold and close pop-up book"
        >
          <X size={16} aria-hidden="true" />
          <span>Fold book</span>
        </button>

        <div className="popup-book-spread">
          {/* Left Page — unfolds from spine */}
          <motion.div
            className="popup-page popup-page-left"
            initial={reduceMotion ? false : { rotateY: 28, opacity: 0.6 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
          >
            <div className="popup-badges-row">
              <span className={cn("ach-rank-pill", achievement.id === "glitch-hunters-hyderabad" && "is-amber")}>
                {study.rankBadge}
              </span>
              <span className="popup-loc-chip">
                <MapPin size={12} aria-hidden="true" />
                {study.location}
              </span>
            </div>

            <h3>{study.title}</h3>
            <p className="popup-subtitle">
              {study.team ? `Team ${study.team} · ` : ""}
              <strong>{study.projectName}</strong> — {study.result}
            </p>

            <p className="popup-body-copy">{study.overview}</p>

            <div className="popup-problem-block">
              <span className="popup-mini-label">Problem Addressed</span>
              <p>{study.problem}</p>
            </div>

            <div className="popup-actions-row">
              <button
                type="button"
                className="popup-modal-btn"
                onClick={onOpenFullModal}
              >
                <Eye size={14} aria-hidden="true" />
                <span>Open full case study</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Center Book Spine Crease */}
          <div className="popup-spine-crease" aria-hidden="true" />

          {/* Right Page — 3D standing pop-up photo cutout + existing photo picker */}
          <motion.div
            className="popup-page popup-page-right"
            initial={reduceMotion ? false : { rotateY: -28, opacity: 0.6 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.56, delay: 0.05, ease: EASE_EDITORIAL }}
          >
            {activePhoto && (
              <div className="popup-cutout-stage">
                <div className="popup-cutout-shadow" aria-hidden="true" />
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={activePhoto.src}
                    className="popup-standup-card"
                    initial={
                      reduceMotion
                        ? false
                        : { rotateX: -76, opacity: 0.25, y: 12 }
                    }
                    animate={{ rotateX: 0, opacity: 1, y: 0 }}
                    exit={
                      reduceMotion
                        ? undefined
                        : { rotateX: -60, opacity: 0, y: 8 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 170,
                      damping: 19,
                      mass: 0.85,
                    }}
                  >
                    <div className="popup-photo-well">
                      <Image
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        width={activePhoto.aspect === "portrait" ? 900 : 1200}
                        height={activePhoto.aspect === "portrait" ? 1200 : 800}
                        className="popup-photo-img"
                      />
                    </div>
                    <figcaption className="popup-photo-caption">
                      {activePhoto.caption}
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>
            )}

            {study.eventPhotos.length > 1 && (
              <div className="popup-thumb-strip" role="tablist" aria-label="Achievement photographs">
                {study.eventPhotos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeIdx}
                    aria-label={photo.caption}
                    onClick={() => setPhotoIdx(idx)}
                    className={cn("popup-thumb-btn", idx === safeIdx && "is-active")}
                  >
                    <Image
                      src={photo.src}
                      alt=""
                      width={120}
                      height={90}
                      className="popup-thumb-img"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * 3D Trophy Shelf + Pop-Up Book Achievements Exhibition:
 * Clicking either trophy on the shelf unfolds a 3D pop-up book displaying ONLY
 * genuine existing text and photographs, with quick access to the full case study modal.
 */
export function AchievementsShowcase() {
  const reduceMotion = useReducedMotionSafe();
  const [openBookId, setOpenBookId] = useState<HackathonCaseStudy["id"] | null>(null);
  const [activeStudy, setActiveStudy] = useState<HackathonCaseStudy | null>(null);

  useEffect(() => {
    if (!openBookId || activeStudy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenBookId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openBookId, activeStudy]);

  const openAchievement = openBookId
    ? hackathonAchievements.find((a) => a.id === openBookId) ?? null
    : null;
  const openStudy = openBookId ? hackathonCaseStudies[openBookId] ?? null : null;

  return (
    <section id="achievements" className="section achievements-section trophy-shelf-section">
      <div className="ach-inner">
        <header className="section-header-clean">
          <h2>Milestones that shaped my journey</h2>
          <p>
            Select either trophy on the shelf to open its 3D pop-up book with real project details and event photographs.
          </p>
        </header>

        {/* Upper 3D Trophy Shelf */}
        <div className="trophy-shelf-wrap">
          <div className="trophy-shelf-row">
            {hackathonAchievements.map((item, idx) => {
              const id = item.id as HackathonCaseStudy["id"];
              return (
                <ShelfTrophy
                  key={item.id}
                  item={item}
                  index={idx}
                  isOpen={openBookId === id}
                  onToggleBook={() =>
                    setOpenBookId((prev) => (prev === id ? null : id))
                  }
                />
              );
            })}
          </div>

          {/* Physical beveled 3D shelf ledge */}
          <div className="shelf-ledge-3d" aria-hidden="true">
            <span className="shelf-ledge-top" />
            <span className="shelf-ledge-front" />
          </div>
        </div>

        {/* Unfolding 3D Pop-Up Book Reveal */}
        <AnimatePresence mode="wait">
          {openAchievement && openStudy && (
            <AchievementPopupBook
              key={openStudy.id}
              achievement={openAchievement}
              study={openStudy}
              onClose={() => setOpenBookId(null)}
              onOpenFullModal={() => setActiveStudy(openStudy)}
            />
          )}
        </AnimatePresence>

        {/* Lower Shelf Tier — Event Involvement */}
        <div className="ach-group-label is-involvement">
          <Users size={14} aria-hidden="true" />
          <span>Event Involvement</span>
        </div>

        <div className="ach-involvement-list">
          {eventInvolvement.map((entry) => (
            <motion.article
              key={entry.id}
              initial={reduceMotion ? false : { opacity: 0.3, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="ach-volunteer-pass shelf-lower-pass"
            >
              <div className="ach-pass-stub">
                <span className="ach-pass-role">{entry.role}</span>
                <Users size={20} aria-hidden="true" />
              </div>

              <div className="ach-pass-body">
                <div className="ach-pass-head">
                  <h3>{entry.role} — {entry.event}</h3>
                  <span className="ach-pass-fest">{entry.fest}</span>
                </div>
                <p>{entry.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <HackathonCaseStudyModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </section>
  );
}
