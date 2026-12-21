"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Database, FileSpreadsheet, FolderOpen, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { experienceItems } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Interactive 3D Glass Data Archive for Professional Experience.
 * Hover or click the archive to smoothly open its translucent glass drawer,
 * revealing the emerging Excel data sheet and exact internship record.
 */
export function ExperienceArchive() {
  const reduceMotion = useReducedMotionSafe();
  const [opened, setOpened] = useState(false);
  const item = experienceItems[0];

  if (!item) return null;

  return (
    <section id="experience" className="section exp-archive-section" aria-label="Professional Experience">
      <div className="exp-ambient-glow" aria-hidden="true" />

      <Reveal>
        <SectionHeading
          eyebrow="Professional Experience"
          title="Organized data. Real responsibility."
          description="Interact with the floating glass archive to open the record from my internship experience."
          index="06"
          className="mb-12"
        />

        <div className="exp-archive-grid">
          {/* Interactive 3D Translucent Glass Archive Cabinet */}
          <div
            className={cn("exp-cabinet-stage", opened && "is-open")}
            onMouseEnter={() => setOpened(true)}
            onMouseLeave={() => setOpened(false)}
          >
            <button
              type="button"
              onClick={() => setOpened((prev) => !prev)}
              aria-expanded={opened}
              aria-label={opened ? "Close digital archive" : "Open digital archive"}
              className="exp-cabinet-trigger"
            >
              {/* Floating pastel data chips moving gently around the archive */}
              <span className="exp-data-chip chip-1" aria-hidden="true">
                <FileSpreadsheet size={13} />
                <span>.xlsx</span>
              </span>
              <span className="exp-data-chip chip-2" aria-hidden="true">
                <Database size={13} />
                <span>Records</span>
              </span>
              <span className="exp-data-chip chip-3" aria-hidden="true">
                <Sparkles size={12} />
                <span>Verified</span>
              </span>

              <div className="exp-cabinet-3d">
                {/* Back glass wall */}
                <div className="exp-drawer-back" aria-hidden="true" />

                {/* Emerging translucent spreadsheet data sheet */}
                <motion.div
                  className="exp-emerging-sheet"
                  animate={
                    reduceMotion
                      ? undefined
                      : opened
                        ? { y: -56, rotateX: -12, scale: 1.03, opacity: 1 }
                        : { y: 4, rotateX: 0, scale: 0.96, opacity: 0.85 }
                  }
                  transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
                >
                  <div className="sheet-header-row">
                    <span className="sheet-dot d1" />
                    <span className="sheet-dot d2" />
                    <span className="sheet-dot d3" />
                    <small>Records · Excel</small>
                  </div>
                  <div className="sheet-grid-lines" aria-hidden="true">
                    <span /><span /><span /><span />
                    <span /><span /><span /><span />
                    <span /><span /><span /><span />
                  </div>
                </motion.div>

                {/* Front translucent drawer face */}
                <motion.div
                  className="exp-drawer-front"
                  animate={
                    reduceMotion
                      ? undefined
                      : opened
                        ? { rotateX: -26, y: 20, z: 38 }
                        : { rotateX: 0, y: 0, z: 18 }
                  }
                  transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
                >
                  <FolderOpen size={24} className="exp-folder-icon" aria-hidden="true" />
                  <span className="exp-drawer-title">2024 Archive</span>
                  <span className="exp-drawer-handle" aria-hidden="true" />
                  <span className="exp-drawer-hint">
                    {opened ? "Archive open" : "Hover or tap to open"}
                  </span>
                </motion.div>
              </div>
            </button>
          </div>

          {/* Floating Glass Experience Panel */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            animate={
              reduceMotion
                ? undefined
                : opened
                  ? { y: -4, scale: 1.01 }
                  : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className={cn("exp-info-glass", opened && "is-active")}
          >
            <div className="exp-info-top">
              <span className="exp-role-pill">Internship</span>
              <span className="exp-period-pill">
                <Calendar size={12} aria-hidden="true" />
                {item.period}
              </span>
            </div>

            <h3>{item.role}</h3>
            <p className="exp-org">{item.organization}</p>

            <div className="exp-divider" aria-hidden="true" />

            <ul className="exp-highlights">
              {item.highlights.map((line) => (
                <li key={line}>
                  <span className="exp-dot" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </Reveal>
    </section>
  );
}
