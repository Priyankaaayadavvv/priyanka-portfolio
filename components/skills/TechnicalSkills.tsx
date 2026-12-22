"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SectionTechBackdrop } from "@/components/effects/SectionTechBackdrop";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { technicalSkillCategories } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  wrench: Wrench,
  sparkles: Sparkles,
} as const;

/**
 * Single unified interactive Technical Skills explorer.
 * Replaces the previous constellation tree and duplicate cards with one clear,
 * responsive category-and-detail layout covering all six approved categories.
 */
export function TechnicalSkills() {
  const categories = technicalSkillCategories;
  const reduceMotion = useReducedMotionSafe();
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "programming-languages");

  const activeIndex = Math.max(
    0,
    categories.findIndex((cat) => cat.id === activeId)
  );
  const activeCategory = categories[activeIndex] ?? categories[0];
  const ActiveIcon = CATEGORY_ICONS[activeCategory.icon];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % categories.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + categories.length) % categories.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = categories.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      const target = categories[nextIdx];
      if (target) {
        setActiveId(target.id);
        const btn = document.getElementById(`skill-tab-${target.id}`);
        btn?.focus();
      }
    }
  }

  return (
    <section
      id="skills"
      className="section skills-explorer-section"
      aria-label="Technical Skills"
    >
      <div className="skills-explorer-wash" aria-hidden="true" />
      <SectionTechBackdrop variant="constellation-glyphs" />

      <div className="skills-explorer-inner">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools & technologies I work with"
            description="Select any category to explore the languages, frameworks, and tools I use across my projects and coursework."
            className="mb-10"
          />

          <div className="skills-explorer-card">
            {/* Left / Top Category Selector */}
            <div
              className="skills-tab-list"
              role="tablist"
              aria-label="Technical skill categories"
            >
              {categories.map((cat, idx) => {
                const Icon = CATEGORY_ICONS[cat.icon];
                const isActive = cat.id === activeCategory.id;

                return (
                  <button
                    key={cat.id}
                    id={`skill-tab-${cat.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`skill-panel-${cat.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveId(cat.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={cn(
                      "skills-tab-btn",
                      `skill-tone-${cat.accent}`,
                      isActive && "is-active"
                    )}
                  >
                    {isActive && !reduceMotion && (
                      <motion.span
                        layoutId="skills-active-surface"
                        className="skills-tab-active-bg"
                        transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                      />
                    )}
                    {isActive && reduceMotion && (
                      <span className="skills-tab-active-bg" />
                    )}

                    <span className="skills-tab-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>

                    <span className="skills-tab-text">
                      <span className="skills-tab-title">{cat.category}</span>
                      <span className="skills-tab-sub">{cat.shortNote}</span>
                    </span>

                    <span className="skills-tab-right" aria-hidden="true">
                      <span className="skills-tab-count">{cat.skills.length}</span>
                      <ChevronRight size={15} className="skills-tab-arrow" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right / Bottom Active Category Detail Panel */}
            <div className="skills-detail-stage perspective-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  id={`skill-panel-${activeCategory.id}`}
                  role="tabpanel"
                  aria-labelledby={`skill-tab-${activeCategory.id}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 14, rotateX: 6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10, rotateX: -4, scale: 0.985 }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  style={reduceMotion ? undefined : { transformStyle: "preserve-3d" }}
                  className={cn("skills-detail-panel", `skill-tone-${activeCategory.accent}`)}
                >
                  <div className="skills-detail-head">
                    <span className="skills-detail-icon" aria-hidden="true">
                      <ActiveIcon size={22} />
                    </span>
                    <div>
                      <h3>{activeCategory.category}</h3>
                      <p className="skills-detail-count">
                        {activeCategory.skills.length}{" "}
                        {activeCategory.skills.length === 1 ? "technology" : "technologies"}
                      </p>
                    </div>
                  </div>

                  <p className="skills-detail-desc">{activeCategory.description}</p>

                  <div
                    className="skills-chip-grid"
                    role="list"
                    aria-label={`${activeCategory.category} technologies`}
                  >
                    {activeCategory.skills.map((skill, idx) => (
                      <motion.div
                        key={skill}
                        role="listitem"
                        initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={reduceMotion ? undefined : { y: -3, scale: 1.05 }}
                        transition={{
                          duration: 0.26,
                          delay: reduceMotion ? 0 : idx * 0.04,
                          ease: EASE_EDITORIAL,
                        }}
                        className="skills-tech-chip"
                      >
                        <span className="skills-tech-dot" aria-hidden="true" />
                        <span>{skill}</span>
                      </motion.div>
                    ))}
                  </div>

                  {activeCategory.appliedIn && (
                    <div className="skills-applied-note">
                      <span className="skills-applied-label">In practice</span>
                      <p>{activeCategory.appliedIn}</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
