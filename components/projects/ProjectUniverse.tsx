"use client";

import { useMemo, useState } from "react";
import { Layers, Orbit } from "lucide-react";
import { ProjectCarousel3D } from "@/components/projects/ProjectCarousel3D";
import { ProjectStackView } from "@/components/projects/ProjectStackView";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";
import { ProjectXRayModal } from "@/components/projects/ProjectXRayModal";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

/**
 * Projects Showcase:
 * Keeps the 360° Orbit (GrowthTrack leading) and adds a "Stack view" switch
 * where large 3D project cards stack cleanly on scroll.
 */
export function ProjectUniverse() {
  const [viewMode, setViewMode] = useState<"orbit" | "stack">("orbit");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [xrayProject, setXrayProject] = useState<Project | null>(null);

  const orderedProjects = useMemo(() => {
    const gtIdx = projects.findIndex((p) => p.id === "growthtrack");
    if (gtIdx <= 0) return projects;
    return [projects[gtIdx], ...projects.slice(0, gtIdx), ...projects.slice(gtIdx + 1)];
  }, []);

  return (
    <section id="projects" className="section projects-section universe-section orbit-section-clean">
      <div className="universe-inner">
        <div className="proj-header-bar">
          <header className="orbit-section-header proj-header-clean">
            <h2 className="orbit-section-title hand-underline-wrap">
              <span>Selected projects</span>
              <svg className="hand-underline-svg" viewBox="0 0 220 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M 3 10 Q 65 2, 128 8 T 217 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </h2>
            <p className="orbit-section-desc">
              Rotate through the 360° Orbit or switch to Stack view for scroll-stacking 3D project cards.
            </p>
          </header>

          <div className="proj-view-switch" role="group" aria-label="Project layout view">
            <button
              type="button"
              onClick={() => setViewMode("orbit")}
              aria-pressed={viewMode === "orbit"}
              className={cn("proj-switch-btn", viewMode === "orbit" && "is-active")}
            >
              <Orbit size={14} aria-hidden="true" />
              <span>Orbit view</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("stack")}
              aria-pressed={viewMode === "stack"}
              className={cn("proj-switch-btn", viewMode === "stack" && "is-active")}
            >
              <Layers size={14} aria-hidden="true" />
              <span>Stack view</span>
            </button>
          </div>
        </div>

        {viewMode === "orbit" ? (
          <ProjectCarousel3D
            projects={projects}
            onInspect={(project) => setSelectedProject(project)}
            onXRay={(project) => setXrayProject(project)}
          />
        ) : (
          <ProjectStackView
            projects={orderedProjects}
            onInspect={(project) => setSelectedProject(project)}
            onXRay={(project) => setXrayProject(project)}
          />
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ProjectXRayModal
        project={xrayProject}
        onClose={() => setXrayProject(null)}
      />
    </section>
  );
}
