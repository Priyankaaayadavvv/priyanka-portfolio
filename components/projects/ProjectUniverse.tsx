"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SectionTechBackdrop } from "@/components/effects/SectionTechBackdrop";
import { UniverseBackground } from "@/components/projects/UniverseBackground";
import { ProjectCarousel3D } from "@/components/projects/ProjectCarousel3D";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

/**
 * Single unified 360° Orbit project showcase.
 * Displays each project inside the orbit and its integrated spotlight panel,
 * with a detail modal for screenshots, presentation video, and concept visuals.
 */
export function ProjectUniverse() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section projects-section universe-section">
      <UniverseBackground />
      <SectionTechBackdrop variant="orbit-grid" />

      <div className="universe-inner">
        <Reveal>
          <div className="universe-head-row">
            <SectionHeading
              eyebrow="Selected Projects"
              title="Projects built from real ideas"
              description="Rotate through the 360° showcase to explore each project's purpose, technology stack, and live links — or open its gallery for screenshots and walkthroughs."
            />
          </div>

          <ProjectCarousel3D
            projects={projects}
            onInspect={(project) => setSelectedProject(project)}
          />
        </Reveal>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
