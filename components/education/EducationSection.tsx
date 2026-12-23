"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { educationItems } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Scroll-drawing 3D Academic Timeline:
 * Vertical spine physically draws itself via scroll progress while each entry
 * unfolds forward along a 3D hinge (distinct from generic fade-up entrances).
 */
export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [activeId, setActiveId] = useState<string>(educationItems[0]?.id ?? "btech-cse");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 62%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="section education-section edu-3d-section"
      aria-label="Education"
    >
      <div className="edu-inner">
        <header className="section-header-clean">
          <h2>Academic foundations</h2>
          <p>
            Building computer science fundamentals alongside hands-on full-stack software development.
          </p>
        </header>

        <div className="edu-timeline-wrap">
          <div className="edu-spine" aria-hidden="true">
            <motion.span
              className="edu-spine-fill"
              style={reduceMotion ? { scaleY: 1 } : { scaleY: spineScale, transformOrigin: "top" }}
            />
          </div>

          <div className="edu-entries">
            {educationItems.map((item, idx) => {
              const active = item.id === activeId;
              const Icon = idx === 0 ? GraduationCap : BookOpen;

              return (
                <motion.article
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0.25, rotateX: 28, y: 24 }}
                  whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.62, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                  style={{ transformPerspective: 1000, transformOrigin: "center bottom" }}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  className={cn("edu-entry-row", active && "is-active")}
                >
                  <div className="edu-marker-col" aria-hidden="true">
                    <div className={cn("edu-marker-orb", active && "is-active")}>
                      <Icon size={20} />
                    </div>
                  </div>

                  <div className="edu-panel-3d">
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
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
