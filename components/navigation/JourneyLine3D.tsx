"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

const STOPS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
  { id: "message-me", label: "Message Me" },
] as const;

/**
 * Single vertical glowing 3D Journey Line connecting every section along the right edge
 * (desktop >= 1240px only so it never overlaps content on tablets or mobile).
 */
export function JourneyLine3D() {
  const reduceMotion = useReducedMotionSafe();
  const [activeId, setActiveId] = useState<string>("home");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -50%" }
    );

    STOPS.forEach((stop) => {
      const el = document.getElementById(stop.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="journey-line-nav" aria-label="Page journey progress">
      <div className="journey-rail-track" aria-hidden="true">
        <motion.span
          className="journey-rail-glow"
          style={
            reduceMotion
              ? { scaleY: 1, transformOrigin: "top" }
              : { scaleY: smoothProgress, transformOrigin: "top" }
          }
        />
      </div>

      <ul className="journey-stops">
        {STOPS.map((stop) => {
          const isActive = activeId === stop.id;
          return (
            <li key={stop.id}>
              <a
                href={`#${stop.id}`}
                aria-label={`Jump to ${stop.label}`}
                aria-current={isActive ? "location" : undefined}
                className={cn("journey-dot-link", isActive && "is-active")}
              >
                <span className="journey-dot-label">{stop.label}</span>
                <span className="journey-dot-node" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
