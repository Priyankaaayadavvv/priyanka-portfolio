"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { educationItems } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * 3D Stepping Path with Milestones:
 * An angled isometric road/path physically draws itself on scroll while
 * elevated milestone plinths sit anchored along the curve.
 */
export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [activeId, setActiveId] = useState<string>(educationItems[0]?.id ?? "btech-cse");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 58%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="section education-section edu-path-section"
      aria-label="Education"
    >
      <div className="edu-inner">
        <header className="section-header-clean">
          <h2>Academic foundations</h2>
          <p>
            Building computer science fundamentals alongside hands-on full-stack software development.
          </p>
        </header>

        <div className="edu-path-stage">
          {/* Curved 3D perspective path connecting milestones */}
          <svg
            className="edu-winding-svg"
            viewBox="0 0 900 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 40 165 C 240 20, 420 210, 620 90 C 740 25, 815 110, 865 72"
              className="edu-path-track"
              fill="none"
            />
            <motion.path
              d="M 40 165 C 240 20, 420 210, 620 90 C 740 25, 815 110, 865 72"
              className="edu-path-draw"
              fill="none"
              style={reduceMotion ? undefined : { pathLength }}
            />
          </svg>

          <div className="edu-milestones-grid">
            {educationItems.map((item, idx) => {
              const active = item.id === activeId;
              const Icon = idx === 0 ? GraduationCap : BookOpen;

              return (
                <motion.article
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0.3, y: 26, rotateX: 20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.58, delay: idx * 0.12, ease: EASE_EDITORIAL }}
                  style={{ transformPerspective: 1000 }}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  className={cn(
                    "edu-milestone-plinth",
                    idx === 0 ? "is-elevated" : "is-grounded",
                    active && "is-active"
                  )}
                >
                  <div className="edu-beacon-pin" aria-hidden="true">
                    <span className="edu-beacon-ring" />
                    <span className="edu-beacon-core">
                      <Icon size={18} />
                    </span>
                  </div>

                  <div className="edu-plinth-surface">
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
                  <span className="edu-plinth-shadow" aria-hidden="true" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
