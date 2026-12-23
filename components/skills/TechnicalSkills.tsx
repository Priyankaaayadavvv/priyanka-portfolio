"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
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
import { projects, technicalSkillCategories } from "@/data/portfolio";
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

function normalizeToken(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function projectMatchesSkill(tags: string[], skill: string): boolean {
  const s = normalizeToken(skill);
  return tags.some((tag) => {
    const t = normalizeToken(tag);
    if (t === s) return true;
    // Match singular/plural exact variants like "AI APIs" <-> "AI API Integration"
    if (s === "aiapiintegration" && t === "aiapis") return true;
    if (s === "dbms" && t === "database") return true;
    return false;
  });
}

/**
 * Interactive 3D Skill Constellation paired with a readable 6-category explorer.
 * Selecting any skill node or chip dynamically highlights existing projects that list it.
 */
export function TechnicalSkills() {
  const categories = technicalSkillCategories;
  const reduceMotion = useReducedMotionSafe();
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "programming-languages");
  const [selectedSkill, setSelectedSkill] = useState<string | null>("React");

  const activeIndex = Math.max(
    0,
    categories.findIndex((cat) => cat.id === activeId)
  );
  const activeCategory = categories[activeIndex] ?? categories[0];
  const ActiveIcon = CATEGORY_ICONS[activeCategory.icon];

  const matchingProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return projects.filter((p) =>
      projectMatchesSkill([...p.tags, ...(p.stack ?? [])], selectedSkill)
    );
  }, [selectedSkill]);

  function handleSelectSkill(skill: string, categoryId: string) {
    setActiveId(categoryId);
    setSelectedSkill((prev) => (prev === skill ? null : skill));
  }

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
        setSelectedSkill(target.skills[0] ?? null);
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
            Select any skill in the constellation or list to see which projects use it.
          </p>
        </header>

        <div className="skills-3d-grid">
          <SkillConstellation3D
            categories={categories}
            activeCategoryId={activeCategory.id}
            selectedSkill={selectedSkill}
            onSelectCategory={setActiveId}
            onSelectSkill={handleSelectSkill}
          />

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
                    onClick={() => {
                      setActiveId(cat.id);
                      if (!cat.skills.includes(selectedSkill ?? "")) {
                        setSelectedSkill(cat.skills[0] ?? null);
                      }
                    }}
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
                    {activeCategory.skills.map((skill) => {
                      const isPicked = selectedSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          aria-pressed={isPicked}
                          onClick={() => handleSelectSkill(skill, activeCategory.id)}
                          className={cn("skills-tech-chip is-selectable", isPicked && "is-picked")}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>

                  {/* Live project highlighting for the selected skill */}
                  {selectedSkill && (
                    <div className="skills-match-box" aria-live="polite">
                      <span className="skills-match-label">
                        Projects listing <strong>{selectedSkill}</strong>
                      </span>
                      {matchingProjects.length > 0 ? (
                        <div className="skills-match-list">
                          {matchingProjects.map((proj) => (
                            <a
                              key={proj.id}
                              href="#projects"
                              className="skills-match-pill"
                            >
                              <span>{proj.title}</span>
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      ) : (
                        <p className="skills-match-empty">
                          No project tag lists {selectedSkill} directly.
                        </p>
                      )}
                    </div>
                  )}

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
