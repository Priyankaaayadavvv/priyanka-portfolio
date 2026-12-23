"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Eye, MapPin, RotateCw, Trophy, Users } from "lucide-react";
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
 * Interactive 3D Flip Card for major hackathon achievements:
 * Front: Dimensional trophy/rank pedestal with Top 8 highlight.
 * Back: Expanded description, location, project tag, and Case Study trigger.
 */
function FlipAchievementCard({
  item,
  index,
  onOpenStudy,
}: {
  item: HackathonAchievement;
  index: number;
  onOpenStudy: () => void;
}) {
  const reduceMotion = useReducedMotionSafe();
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0.25, y: 26, rotateX: 16 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.56, delay: index * 0.1, ease: EASE_EDITORIAL }}
      style={{ transformPerspective: 1100 }}
      className="ach-flip-stage"
    >
      <motion.div
        className={cn("ach-flip-inner", flipped && "is-flipped")}
        animate={reduceMotion ? undefined : { rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front Face */}
        <div
          className={cn(
            "ach-flip-face ach-flip-front",
            index === 0 ? "is-primary-milestone" : "is-secondary-milestone"
          )}
          aria-hidden={flipped}
        >
          <div className="ach-front-top">
            <span className="ach-pedestal-icon" aria-hidden="true">
              {index === 0 ? <Trophy size={24} /> : <Award size={24} />}
            </span>
            <span className={cn("ach-rank-pill", index === 0 && "is-amber")}>
              {item.rankBadge}
            </span>
          </div>

          <div className="ach-front-body">
            <h3>{item.title}</h3>
            <p className="ach-front-result">{item.result}</p>
            <div className="ach-meta-row">
              <span className="ach-meta-pill">
                <MapPin size={12} aria-hidden="true" />
                {item.location}
              </span>
              {item.project && (
                <span className="ach-meta-pill">Project: {item.project}</span>
              )}
            </div>
          </div>

          <div className="ach-face-actions">
            <button
              type="button"
              className="ach-flip-btn"
              onClick={() => setFlipped(true)}
              aria-expanded={flipped}
              tabIndex={flipped ? -1 : 0}
            >
              <RotateCw size={14} aria-hidden="true" />
              <span>Flip for details</span>
            </button>
            <button
              type="button"
              className="ach-case-btn"
              onClick={onOpenStudy}
              tabIndex={flipped ? -1 : 0}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Case study</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Back Face */}
        <div
          className="ach-flip-face ach-flip-back"
          aria-hidden={!flipped}
        >
          <div className="ach-back-top">
            <span className="ach-back-kicker">{item.location}</span>
            <span className={cn("ach-rank-pill", index === 0 && "is-amber")}>
              {item.rankBadge}
            </span>
          </div>

          <h3>{item.title}</h3>
          <p className="ach-back-desc">{item.description}</p>
          {item.project && (
            <p className="ach-back-project">
              Built project: <strong>{item.project}</strong>
            </p>
          )}

          <div className="ach-face-actions">
            <button
              type="button"
              className="ach-flip-btn"
              onClick={() => setFlipped(false)}
              aria-expanded={flipped}
              tabIndex={flipped ? 0 : -1}
            >
              <RotateCw size={14} aria-hidden="true" />
              <span>Flip back</span>
            </button>
            <button
              type="button"
              className="ach-case-btn is-primary"
              onClick={onOpenStudy}
              tabIndex={flipped ? 0 : -1}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Open gallery</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Interactive 3D Achievements Showcase:
 * 3D flip cards opening the genuine GrowthTrack & MARG case study modals,
 * paired with the Pragyan Tech Fest volunteer record.
 */
export function AchievementsShowcase() {
  const reduceMotion = useReducedMotionSafe();
  const [activeStudy, setActiveStudy] = useState<HackathonCaseStudy | null>(null);

  return (
    <section id="achievements" className="section achievements-section ach-3d-section">
      <div className="ach-inner">
        <header className="section-header-clean">
          <h2>Milestones that shaped my journey</h2>
          <p>
            Flip either hackathon card for quick details, or open its full case study
            to browse genuine event photographs.
          </p>
        </header>

        <div className="ach-trophy-grid ach-flip-grid">
          {hackathonAchievements.map((item, idx) => (
            <FlipAchievementCard
              key={item.id}
              item={item}
              index={idx}
              onOpenStudy={() => {
                const study = hackathonCaseStudies[item.id as HackathonCaseStudy["id"]];
                if (study) setActiveStudy(study);
              }}
            />
          ))}
        </div>

        <div className="ach-group-label is-involvement">
          <Users size={14} aria-hidden="true" />
          <span>Event Involvement</span>
        </div>

        <div className="ach-involvement-list">
          {eventInvolvement.map((entry) => (
            <motion.article
              key={entry.id}
              initial={reduceMotion ? false : { opacity: 0.3, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="ach-volunteer-pass"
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
