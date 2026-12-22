"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SectionTechBackdrop } from "@/components/effects/SectionTechBackdrop";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { educationItems } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Interactive 3D Academic Timeline Exhibition.
 * Displays exact verified education entries with perspective depth,
 * animated beam progress, and floating academic emblems.
 */
export function EducationSection() {
  const reduceMotion = useReducedMotionSafe();
  const [activeId, setActiveId] = useState<string>(educationItems[0]?.id ?? "btech-cse");

  return (
    <section
      id="education"
      className="section education-section"
      aria-label="Education"
    >
      <div className="edu-bg-glow" aria-hidden="true" />
      <SectionTechBackdrop variant="academic-nodes" />

      <Reveal>
        <SectionHeading
          eyebrow="Education"
          title="Academic foundations"
          description="Building computer science fundamentals alongside hands-on full-stack software development."
          className="mb-12"
        />

        <div className="edu-timeline-wrap">
          {/* Vertical glowing academic timeline spine */}
          <div className="edu-spine" aria-hidden="true">
            <motion.span
              className="edu-spine-fill"
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            />
          </div>

          <div className="edu-entries">
            {educationItems.map((item, idx) => {
              const active = item.id === activeId;
              const Icon = idx === 0 ? GraduationCap : BookOpen;

              return (
                <motion.article
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.58, delay: idx * 0.1, ease: EASE_EDITORIAL }}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "edu-entry-row",
                    `edu-accent-${item.accent}`,
                    active && "is-active"
                  )}
                >
                  {/* Floating Academic Marker */}
                  <div className="edu-marker-col" aria-hidden="true">
                    <div className={cn("edu-marker-orb", active && "is-active")}>
                      <Icon size={20} />
                    </div>
                  </div>

                  {/* Interactive 3D Institution Panel */}
                  <div className="perspective-stage w-full">
                    <motion.div
                      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.012, rotateX: 3.5, rotateY: -2.5 }}
                      className="edu-panel-3d"
                    >
                      <div className="edu-panel-top">
                        <div className="edu-badges">
                          <span className="edu-status-pill">{item.status}</span>
                          <span className="edu-period-pill">
                            <Calendar size={12} aria-hidden="true" />
                            {item.period}
                          </span>
                        </div>

                        <div className="edu-score-block">
                          <span className="edu-score-label">{item.metricLabel}</span>
                          <span className="edu-score-value">{item.metricValue}</span>
                        </div>
                      </div>

                      <h3>{item.degree}</h3>

                      <div className="edu-institution-row">
                        <strong>{item.institution}</strong>
                        <span className="edu-loc">
                          <MapPin size={12} aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
