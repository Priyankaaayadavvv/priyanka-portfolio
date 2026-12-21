"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, Eye, Network, Orbit, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Interactive3DCard } from "@/components/three/Interactive3DCard";
import { Reveal } from "@/components/animations/Reveal";
import { UniverseBackground } from "@/components/projects/UniverseBackground";
import { ProjectCarousel3D } from "@/components/projects/ProjectCarousel3D";
import { AIOrbitalSystem } from "@/components/projects/AIOrbitalSystem";
import { ProjectSpatialMap } from "@/components/projects/ProjectSpatialMap";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";
import { MargNetworkVisual } from "@/components/projects/MargNetworkVisual";
import { GrowthTrackEcosystem } from "@/components/projects/GrowthTrackEcosystem";
import { GroceryStockLogo } from "@/components/projects/GroceryStockLogo";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

type UniverseMode = "orbit" | "ai-core" | "spatial";

const VIEW_MODES: Array<{ id: UniverseMode; label: string; icon: typeof Orbit }> = [
  { id: "orbit", label: "360° Orbit", icon: Orbit },
  { id: "ai-core", label: "AI Orbital Core", icon: Sparkles },
  { id: "spatial", label: "Spatial Map", icon: Network },
];

/**
 * THE PROJECT UNIVERSE:
 * Interactive 3D digital world combining:
 * - 360° rotating circular project gallery
 * - AI Orbital Core with tilted energy rings
 * - Spatial Project Map showing technical connections
 * - Preserved Interactive3DCard showcase grid displaying all 5 projects
 * - Portal-style detail modal with genuine screenshot gallery & lightbox
 */
export function ProjectUniverse() {
  const reduceMotion = useReducedMotionSafe();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<UniverseMode>("orbit");

  return (
    <section id="projects" className="section projects-section universe-section">
      <UniverseBackground />

      <div className="universe-inner">
        <Reveal>
          <div className="universe-head-row">
            <SectionHeading
              eyebrow="The Project Lab"
              title="Ideas brought to life"
              description="Switch between the 360° rotating gallery, the AI Orbital Core, and the Spatial Project Map — or inspect any project directly below."
              index="03"
            />

            {/* Interactive 3D Experience Switcher */}
            <div className="universe-mode-switcher" role="tablist" aria-label="Project Lab view mode">
              {VIEW_MODES.map((mode) => {
                const Icon = mode.icon;
                const active = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setViewMode(mode.id)}
                    className={cn("universe-mode-btn", active && "is-active")}
                  >
                    {active && !reduceMotion && (
                      <motion.span
                        layoutId="universe-mode-pill"
                        className="universe-mode-bg"
                        transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                      />
                    )}
                    {active && reduceMotion && <span className="universe-mode-bg" />}
                    <Icon size={13} aria-hidden="true" className="universe-mode-icon" />
                    <span className="universe-mode-label">{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D Mode Viewport with Portal Transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={viewMode}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985, y: -10 }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            >
              {viewMode === "orbit" && (
                <ProjectCarousel3D
                  projects={projects}
                  onInspect={(project) => setSelectedProject(project)}
                />
              )}
              {viewMode === "ai-core" && (
                <AIOrbitalSystem
                  projects={projects}
                  onInspect={(project) => setSelectedProject(project)}
                />
              )}
              {viewMode === "spatial" && (
                <ProjectSpatialMap
                  projects={projects}
                  onInspect={(project) => setSelectedProject(project)}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Preserved Project Card Foundation Grid (All 5 Projects) */}
          <div className="universe-grid-divider">
            <span>All 5 Projects</span>
          </div>

          <div className="project-grid universe-project-grid">
            {projects.map((project, index) => {
              const firstShot = project.screenshots?.[0];
              return (
                <Interactive3DCard
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  ariaLabel={`Open ${project.title} details`}
                  className={cn(
                    "project-card",
                    project.accent,
                    project.universeAccent && `u-card-${project.universeAccent}`
                  )}
                >
                  <div className="project-visual">
                    <span className="project-number">0{index + 1}</span>

                    {project.visualType === "screenshots" && firstShot ? (
                      <div className="project-window project-window-real">
                        <div className="window-bar">
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="project-shot-frame">
                          <Image
                            src={firstShot.src}
                            alt={firstShot.alt}
                            width={1440}
                            height={900}
                            loading="lazy"
                            className="project-shot-img"
                          />
                        </div>
                      </div>
                    ) : project.visualType === "grocerystock-logo" ? (
                      <div className="project-window project-window-gs">
                        <GroceryStockLogo compact />
                      </div>
                    ) : project.visualType === "growthtrack-ecosystem" ? (
                      <div className="project-window project-window-gt">
                        <GrowthTrackEcosystem compact />
                      </div>
                    ) : project.visualType === "marg-network" ? (
                      <div className="project-window project-window-marg">
                        <MargNetworkVisual compact />
                      </div>
                    ) : (
                      <div className="project-window">
                        <div className="window-bar">
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="window-ui">
                          <div className="ui-sidebar" />
                          <div className="ui-content">
                            <span />
                            <span />
                            <span />
                            <small className="project-placeholder-tag">
                              <AlertCircle size={11} aria-hidden="true" />
                              {project.id === "grocerystockmanager"
                                ? "Dashboard pending"
                                : project.liveStatus === "needs-confirmation"
                                  ? "URL pending"
                                  : "Preview pending"}
                            </small>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="project-info">
                    <div className="project-info-head">
                      <h3>{project.title}</h3>
                      {project.liveStatus === "verified" && (
                        <span className="project-verified-pill">Live</span>
                      )}
                    </div>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.tags.map((tag) => (
                        <Badge key={tag} tone={project.accent}>
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="project-card-footer">
                      <span className="project-inspect-link">
                        <Eye size={14} aria-hidden="true" />
                        Enter portal
                      </span>
                      {project.liveUrl && project.liveStatus === "verified" && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="project-ext-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Live Demo <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </Interactive3DCard>
              );
            })}
          </div>
        </Reveal>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
