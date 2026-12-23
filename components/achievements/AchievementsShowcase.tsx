"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Award, Eye, MapPin, Sparkles, Trophy, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SectionTechBackdrop } from "@/components/effects/SectionTechBackdrop";
import { HackathonCaseStudyModal } from "@/components/achievements/HackathonCaseStudyModal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import {
  eventInvolvement,
  hackathonAchievements,
  hackathonCaseStudies,
} from "@/data/portfolio";
import type { HackathonAchievement, HackathonCaseStudy } from "@/types/portfolio";
import { EASE_EDITORIAL, SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Trophy3DCard({
  item,
  index,
  onOpen,
}: {
  item: HackathonAchievement;
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING_TILT);
  const sy = useSpring(py, SPRING_TILT);

  const rotateX = useTransform(sy, [0, 1], [11, -11]);
  const rotateY = useTransform(sx, [0, 1], [-12, 12]);
  const lightX = useTransform(sx, [0, 1], ["12%", "88%"]);
  const lightY = useTransform(sy, [0, 1], ["12%", "88%"]);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${lightX} ${lightY}, var(--ach-glow), transparent 70%)`;

  function handleMove(event: MouseEvent<HTMLButtonElement>) {
    if (reduceMotion || !ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    py.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
  }

  function handleLeave() {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE_EDITORIAL }}
      className="perspective-stage"
    >
      <motion.button
        ref={ref}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        style={
          reduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        whileHover={reduceMotion ? undefined : { y: -8, scale: 1.028 }}
        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
        transition={SPRING_TILT}
        aria-label={`Open ${item.title} hackathon case study`}
        data-cursor="VIEW"
        className={cn(
          "ach-trophy-card is-clickable",
          item.accent === "amber" ? "is-amber" : "is-burgundy",
          hovered && "is-hovered"
        )}
      >
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="ach-card-light"
            style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
          />
        )}

        <div className="ach-card-top">
          <div
            className="ach-trophy-pedestal"
            style={{ transform: reduceMotion ? undefined : "translateZ(26px)" }}
          >
            <span className="ach-pedestal-ring" aria-hidden="true" />
            <span className="ach-pedestal-core" aria-hidden="true">
              {index === 0 ? <Trophy size={22} /> : <Award size={22} />}
            </span>
          </div>

          <div
            className="ach-rank-stack"
            style={{ transform: reduceMotion ? undefined : "translateZ(22px)" }}
          >
            <span className="ach-rank-figure">{item.rankBadge}</span>
            <span className="ach-rank-caption">{item.result}</span>
          </div>
        </div>

        <div
          className="ach-card-content"
          style={{ transform: reduceMotion ? undefined : "translateZ(14px)" }}
        >
          <div className="ach-eyebrow-row">
            <span className="ach-cat-tag">
              <Sparkles size={11} aria-hidden="true" />
              Hackathon Case Study
            </span>
          </div>

          <h3>{item.title}</h3>
          <p className="ach-desc">{item.description}</p>

          <div className="ach-meta-row">
            <span className="ach-meta-pill">
              <MapPin size={12} aria-hidden="true" />
              {item.location}
            </span>
            {item.project && (
              <span className="ach-meta-pill is-project">
                Project: {item.project}
              </span>
            )}
          </div>

          <div className="ach-open-case-bar">
            <Eye size={14} aria-hidden="true" />
            <span>Open Case Study & Gallery</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

/**
 * Interactive 3D Achievements Exhibition:
 * - Clickable Hackathon cards opening distinct cinematic GrowthTrack & MARG case studies
 * - Distinct editorial Event Pass Ribbon for Pragyan Tech Fest volunteer involvement
 */
export function AchievementsShowcase() {
  const reduceMotion = useReducedMotionSafe();
  const [activeStudy, setActiveStudy] = useState<HackathonCaseStudy | null>(null);

  return (
    <section id="achievements" className="section achievements-section">
      <div className="ach-bg-glow" aria-hidden="true" />
      <SectionTechBackdrop variant="spotlight-facets" />

      <Reveal>
        <SectionHeading
          eyebrow="Recognition & Involvement"
          title="Milestones that shaped my journey"
          description="Select either hackathon card to read the project details and browse genuine event photographs."
          className="mb-12"
        />

        <div className="ach-group-label">
          <Trophy size={13} aria-hidden="true" />
          <span>Hackathon Case Studies</span>
        </div>

        <div className="ach-trophy-grid">
          {hackathonAchievements.map((item, idx) => (
            <Trophy3DCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={() => {
                const study = hackathonCaseStudies[item.id as HackathonCaseStudy["id"]];
                if (study) setActiveStudy(study);
              }}
            />
          ))}
        </div>

        <div className="ach-group-label is-involvement">
          <Users size={13} aria-hidden="true" />
          <span>Event Involvement</span>
        </div>

        <div className="ach-involvement-list">
          {eventInvolvement.map((entry) => (
            <motion.article
              key={entry.id}
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              whileHover={reduceMotion ? undefined : { y: -2 }}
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

      </Reveal>

      <HackathonCaseStudyModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </section>
  );
}
