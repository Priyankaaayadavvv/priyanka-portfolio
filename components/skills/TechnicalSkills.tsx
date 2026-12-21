"use client";

import { useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  LayoutTemplate,
  Server,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { SkillConstellation } from "@/components/skills/SkillConstellation";
import { SkillTile } from "@/components/skills/SkillTile";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { technicalSkillCategories } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS = {
  code: Code2,
  cpu: Cpu,
  layout: LayoutTemplate,
  server: Server,
  wrench: Wrench,
  sparkles: Sparkles,
} as const;

/**
 * Interactive Technical Skills experience featuring:
 * - Animated editorial ambient backdrop & parallax ring
 * - Category selection bar with sliding indicator
 * - Connected constellation network (desktop/tablet)
 * - 6 visually distinct category cards with 3D-tilt SkillTile chips
 * Strictly uses only the exact approved skills — no ratings or percentages.
 */
export function TechnicalSkills() {
  const categories = technicalSkillCategories;
  const reduceMotion = useReducedMotionSafe();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeFocusId = hoveredId ?? selectedId;

  function handleSelectCategory(id: string) {
    setSelectedId((prev) => (prev === id ? null : id));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && selectedId !== null) {
      setSelectedId(null);
    }
  }

  return (
    <section
      id="skills"
      className="section skills-experience-section"
      aria-label="Technical Skills"
      onKeyDown={handleKeyDown}
    >
      {/* Subtle animated ambient backdrop */}
      <div className="skills-ambient-layer" aria-hidden="true">
        <div className="skills-ambient-orb skills-orb-a" />
        <div className="skills-ambient-orb skills-orb-b" />
        <div className="skills-ambient-grid" />
        <ParallaxLayer offset={-26} className="skills-parallax-ring-wrap">
          <div className="skills-parallax-ring" />
        </ParallaxLayer>
      </div>

      <div className="skills-inner">
        <Reveal>
          <div className="skills-header-bar">
            <SectionHeading
              eyebrow="Technical Skills"
              title="Capabilities across the stack."
              description="Explore the six core areas of my toolkit. Select any category to illuminate its connections and related skills."
              index="05"
            />
          </div>

          {/* Interactive Category Selection Bar */}
          <div className="skills-filter-bar" role="tablist" aria-label="Filter technical skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === null}
              onClick={() => setSelectedId(null)}
              className={cn("skills-filter-btn", selectedId === null && "is-active")}
            >
              {selectedId === null && !reduceMotion && (
                <motion.span
                  layoutId="skill-filter-pill"
                  className="skills-filter-pill-bg"
                  transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                />
              )}
              {selectedId === null && reduceMotion && (
                <span className="skills-filter-pill-bg" />
              )}
              <span className="skills-filter-label">All Categories</span>
              <span className="skills-filter-count">6</span>
            </button>

            {categories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.icon];
              const isActive = selectedId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(cat.id)}
                  onMouseEnter={() => setHoveredId(cat.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={cn("skills-filter-btn", isActive && "is-active")}
                >
                  {isActive && !reduceMotion && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      className="skills-filter-pill-bg"
                      transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                    />
                  )}
                  {isActive && reduceMotion && (
                    <span className="skills-filter-pill-bg" />
                  )}
                  <Icon size={13} aria-hidden="true" className="skills-filter-icon" />
                  <span className="skills-filter-label">{cat.category}</span>
                  <span className="skills-filter-count">{cat.skills.length}</span>
                </button>
              );
            })}

            {selectedId !== null && (
              <button
                type="button"
                className="skills-reset-btn"
                onClick={() => setSelectedId(null)}
                aria-label="Clear selected skill category"
              >
                <X size={13} aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {/* Connected Constellation Visualization (Desktop & Tablet) */}
          <div className="skills-network-wrapper">
            <SkillConstellation
              categories={categories}
              selectedId={selectedId}
              hoveredId={hoveredId}
              onSelect={handleSelectCategory}
              onHover={setHoveredId}
            />
          </div>

          {/* Organized 6-Category Interactive Cards with 3D Tilt Skill Tiles */}
          <div className="skills-bento-grid">
            {categories.map((cat, catIdx) => {
              const Icon = CATEGORY_ICONS[cat.icon];
              const isSelected = selectedId === cat.id;
              const isFocused = activeFocusId === cat.id;
              const isDimmed = activeFocusId !== null && !isFocused;

              return (
                <motion.article
                  key={cat.id}
                  data-accent={cat.accentStyle}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.56,
                    delay: Math.min(catIdx * 0.06, 0.32),
                    ease: EASE_EDITORIAL,
                  }}
                  onMouseEnter={() => setHoveredId(cat.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={cn(
                    "skill-category-card",
                    `accent-${cat.accentStyle}`,
                    `cat-${cat.id}`,
                    cat.skills.length >= 6 && "is-wide",
                    isFocused && "is-focused",
                    isSelected && "is-selected",
                    isDimmed && "is-dimmed"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    aria-pressed={isSelected}
                    className="skill-card-header-btn"
                  >
                    <div className="skill-card-top">
                      <span className="skill-card-icon-wrap" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span className="skill-card-index">{cat.index}</span>
                    </div>

                    <div className="skill-card-heading">
                      <h3>{cat.category}</h3>
                      <p>{cat.tagline}</p>
                    </div>
                  </button>

                  <div className="skill-tiles-wrap" role="list" aria-label={`${cat.category} skills`}>
                    {cat.skills.map((skill, skillIdx) => (
                      <div key={skill} role="listitem">
                        <SkillTile
                          name={skill}
                          index={skillIdx}
                          highlighted={isFocused}
                        />
                      </div>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
