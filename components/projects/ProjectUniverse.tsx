"use client";

import { useState } from "react";
import { ProjectCarousel3D } from "@/components/projects/ProjectCarousel3D";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";
import { ProjectXRayModal } from "@/components/projects/ProjectXRayModal";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

/**
 * Restored & upgraded 360° Orbit project showcase with GrowthTrack leading,
 * dynamic tag filtering, frosted glass front showcase, and interactive 3D Project X-Ray.
 */
export function ProjectUniverse() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [xrayProject, setXrayProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section projects-section universe-section orbit-section-clean">
      <div className="universe-inner">
        <header className="orbit-section-header">
          <h2 className="orbit-section-title">Selected projects</h2>
          <p className="orbit-section-desc">
            Rotate through the 360° showcase to explore each project&apos;s purpose,
            technology stack, and live links — or open its gallery for screenshots and walkthroughs.
          </p>
        </header>

        <ProjectCarousel3D
          projects={projects}
          onInspect={(project) => setSelectedProject(project)}
          onXRay={(project) => setXrayProject(project)}
        />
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
