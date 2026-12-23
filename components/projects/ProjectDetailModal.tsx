"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MargNetworkVisual } from "@/components/projects/MargNetworkVisual";
import { GrowthTrackEcosystem } from "@/components/projects/GrowthTrackEcosystem";
import { GroceryStockLogo } from "@/components/projects/GroceryStockLogo";
import { PresentationVideoCard } from "@/components/projects/PresentationVideoCard";
import { ProjectXRayModal } from "@/components/projects/ProjectXRayModal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

export interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * Detailed interactive project showcase modal featuring:
 * - Real screenshot gallery with thumbnail switcher & fullscreen lightbox
 * - Original MARG Dijkstra network concept visual for MARG
 * - Honest styled placeholders for unverified/unavailable deployments
 * - Exact project description, features, tech stack, and verified live link
 */
export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [activeShot, setActiveShot] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [xrayOpen, setXrayOpen] = useState(false);
  const reduceMotion = useReducedMotionSafe();

  const screenshots = project?.screenshots ?? [];
  const safeIndex = screenshots.length > 0 ? activeShot % screenshots.length : 0;
  const currentShot = screenshots[safeIndex] ?? null;

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && lightboxOpen) {
        event.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen]);

  function handleModalClose() {
    setLightboxOpen(false);
    setXrayOpen(false);
    setActiveShot(0);
    onClose();
  }

  return (
    <>
      <Modal
        open={Boolean(project)}
        onClose={handleModalClose}
        title={project?.title ?? ""}
        subtitle={project?.tags.join(" · ")}
        size="lg"
        className={cn(project?.universeAccent && `modal-accent-${project.universeAccent}`)}
      >
        {project && (
          <div className="project-modal-body">
            {/* Visual Gallery Area */}
            {project.visualType === "marg-network" && (
              <div className="project-modal-visual">
                <MargNetworkVisual />
              </div>
            )}

            {project.visualType === "grocerystock-logo" && (
              <div className="project-modal-visual">
                <GroceryStockLogo />
              </div>
            )}

            {project.visualType === "growthtrack-ecosystem" && (
              <div className="project-modal-visual">
                <GrowthTrackEcosystem />
              </div>
            )}

            {(project.visualType === "screenshots" || project.visualType === "growthtrack-ecosystem") && currentShot && (
              <div className="project-modal-gallery">
                <div className="project-modal-stage">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentShot.src}
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.25 }}
                      className="project-modal-img-wrap"
                    >
                      <Image
                        src={currentShot.src}
                        alt={currentShot.alt}
                        width={1440}
                        height={900}
                        className="project-modal-img"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    className="project-zoom-btn"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Expand ${currentShot.caption}`}
                    title="View larger"
                  >
                    <Maximize2 size={15} />
                    <span>Expand</span>
                  </button>

                  {screenshots.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="gallery-nav-btn is-prev"
                        onClick={() =>
                          setActiveShot((prev) => (prev - 1 + screenshots.length) % screenshots.length)
                        }
                        aria-label="Previous screenshot"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="gallery-nav-btn is-next"
                        onClick={() => setActiveShot((prev) => (prev + 1) % screenshots.length)}
                        aria-label="Next screenshot"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </div>

                <div className="project-modal-caption-row">
                  <span className="project-modal-caption">{currentShot.caption}</span>
                  {screenshots.length > 1 && (
                    <span className="project-modal-counter">
                      {safeIndex + 1} / {screenshots.length}
                    </span>
                  )}
                </div>

                {screenshots.length > 1 && (
                  <div className="project-modal-thumbs" role="tablist" aria-label="Project screenshots">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        role="tab"
                        aria-selected={idx === safeIndex}
                        onClick={() => setActiveShot(idx)}
                        className={cn("project-thumb-btn", idx === safeIndex && "is-active")}
                      >
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={240}
                          height={150}
                          className="project-thumb-img"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {project.presentationVideo && (
              <div className="project-modal-visual">
                <PresentationVideoCard video={project.presentationVideo} />
              </div>
            )}

            {project.visualType === "placeholder" && (
              <div className="project-modal-placeholder">
                <AlertCircle size={22} aria-hidden="true" />
                <strong>{project.placeholderTitle ?? "Live preview pending verification"}</strong>
                <p>{project.placeholderNote}</p>
              </div>
            )}

            {/* Status Note Banner (when live link requires confirmation or auth) */}
            {project.liveStatusNote && (
              <div className="project-status-note">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{project.liveStatusNote}</span>
              </div>
            )}

            {/* Tech Stack */}
            <div className="project-modal-section">
              <span className="project-modal-label">Technology Stack</span>
              <div className="tags mt-2">
                {(project.stack ?? project.tags).map((item) => (
                  <Badge key={item} tone={project.accent} size="md">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Description & Key Features */}
            <div className="project-modal-section">
              <span className="project-modal-label">Overview & Highlights</span>
              <p className="project-modal-desc">{project.description}</p>
              {project.highlights && project.highlights.length > 0 && (
                <ul className="project-modal-bullets">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <span className="project-bullet-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Actions */}
            <div className="project-modal-actions">
              {project.liveUrl && project.liveStatus === "verified" && (
                <Button
                  variant="primary"
                  href={project.liveUrl}
                  target="_blank"
                  rightIcon={<ArrowUpRight size={15} />}
                >
                  Open Live Website
                </Button>
              )}
              <Button variant="ghost" onClick={handleModalClose}>
                Close
              </Button>
            </div>
          </div>
        )}
      <div className="project-modal-footer-bar">
        <Button
          variant="secondary"
          size="md"
          onClick={() => setXrayOpen(true)}
          leftIcon={<Layers size={15} />}
        >
          See how it&apos;s built
        </Button>
      </div>
      </Modal>

      <ProjectXRayModal
        project={xrayOpen ? project : null}
        onClose={() => setXrayOpen(false)}
      />

      {/* Fullscreen Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxOpen && currentShot && (
          <motion.div
            className="project-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={currentShot.caption}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close enlarged screenshot"
            >
              <X size={20} />
            </button>
            <div className="lightbox-img-shell" onClick={(e) => e.stopPropagation()}>
              <Image
                src={currentShot.src}
                alt={currentShot.alt}
                width={1440}
                height={900}
                className="lightbox-img"
              />
              <p className="lightbox-caption">{currentShot.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
