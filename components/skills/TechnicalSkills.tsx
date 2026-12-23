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
import { SkillConstellation3D } from "@/components/skills/SkillConstellation3D";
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
 * Interactive 3D Skill Constellation paired directly alongside
 * the readable 6-category Technical Skills explorer.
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
        document.getElementById(`skill-tab-${target.id}`)?.focus();
      }
    }
  }

  return (
    <section
      id="skills"
      className="section skills-explorer-section skills-3d-section"
      aria-label="Technical Skills"
    >
      <div className="skills-explorer-inner">
        <header className="section-header-clean">
          <h2>Tools &amp; technologies I work with</h2>
          <p>
            Select any category or click a node in the constellation to explore the
            languages, frameworks, and tools used across my projects and coursework.
          </p>
        </header>

        <div className="skills-3d-grid">
          {/* Interactive 3D Skill Constellation */}
          <SkillConstellation3D
            categories={categories}
            activeCategoryId={activeCategory.id}
            onSelectCategory={setActiveId}
          />

          {/* Readable Interactive Category List + Detail Panel */}
          <div className="skills-explorer-card skills-side-panel">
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
                    className={cn("skills-tab-btn", isActive && "is-active")}
                  >
                    <Icon size={17} aria-hidden="true" className="skills-tab-icon" />
                    <span className="skills-tab-copy">
                      <strong>{cat.category}</strong>
                      <small>{cat.shortNote}</small>
                    </span>
                    <ChevronRight size={15} aria-hidden="true" className="skills-tab-arrow" />
                  </button>
                );
              })}
            </div>

            <div className="skills-detail-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  id={`skill-panel-${activeCategory.id}`}
                  role="tabpanel"
                  aria-labelledby={`skill-tab-${activeCategory.id}`}
                  initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                  className="skills-detail-content"
                >
                  <div className="skills-detail-head">
                    <span className="skills-detail-icon-wrap" aria-hidden="true">
                      <ActiveIcon size={20} />
                    </span>
                    <div>
                      <h3>{activeCategory.category}</h3>
                      <p className="skills-detail-short">{activeCategory.shortNote}</p>
                    </div>
                  </div>

                  <p className="skills-detail-desc">{activeCategory.description}</p>

                  <div className="skills-chips-grid">
                    {activeCategory.skills.map((skill) => (
                      <span key={skill} className="skills-tech-chip">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {activeCategory.appliedIn && (
                    <p className="skills-applied-note">{activeCategory.appliedIn}</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
