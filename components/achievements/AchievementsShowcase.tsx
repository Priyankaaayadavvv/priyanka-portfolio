"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Eye, MapPin, Trophy, Users } from "lucide-react";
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
 * Dimensional Trophy Plaque standing on a physical 3D shelf ledge.
 */
function ShelfTrophy({
  item,
  index,
  onOpenStudy,
}: {
  item: HackathonAchievement;
  index: number;
  onOpenStudy: () => void;
}) {
  const reduceMotion = useReducedMotionSafe();

  return (
    <motion.button
      type="button"
      onClick={onOpenStudy}
      initial={reduceMotion ? false : { opacity: 0.3, y: 24, rotateX: 16 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={reduceMotion ? undefined : { y: -12, scale: 1.025 }}
      whileTap={reduceMotion ? undefined : { y: -4, scale: 0.99 }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: EASE_EDITORIAL }}
      style={{ transformPerspective: 1000 }}
      className={cn(
        "shelf-trophy-plaque",
        index === 0 ? "is-gold" : "is-cobalt"
      )}
      aria-label={`Open ${item.title} hackathon case study`}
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
        <Eye size={13} aria-hidden="true" />
        <span>Open case study</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </span>

      <span className="trophy-base-plinth" aria-hidden="true" />
      <span className="trophy-cast-shadow" aria-hidden="true" />
    </motion.button>
  );
}

/**
 * 3D Trophy Shelf Achievements Exhibition:
 * Hackathon trophies stand on a tilted beveled shelf ledge with realistic cast shadows.
 * Clicking any trophy opens its genuine case study modal and event photo gallery.
 */
export function AchievementsShowcase() {
  const reduceMotion = useReducedMotionSafe();
  const [activeStudy, setActiveStudy] = useState<HackathonCaseStudy | null>(null);

  return (
    <section id="achievements" className="section achievements-section trophy-shelf-section">
      <div className="ach-inner">
        <header className="section-header-clean">
          <h2>Milestones that shaped my journey</h2>
          <p>
            Select either trophy on the shelf to read the project details and browse genuine event photographs.
          </p>
        </header>

        {/* Upper 3D Trophy Shelf */}
        <div className="trophy-shelf-wrap">
          <div className="trophy-shelf-row">
            {hackathonAchievements.map((item, idx) => (
              <ShelfTrophy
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

          {/* Physical beveled 3D shelf ledge */}
          <div className="shelf-ledge-3d" aria-hidden="true">
            <span className="shelf-ledge-top" />
            <span className="shelf-ledge-front" />
          </div>
        </div>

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
