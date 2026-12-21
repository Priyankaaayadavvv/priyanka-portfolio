"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Camera,
  CheckCircle2,
  Database,
  Layers,
  MapPin,
  Maximize2,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MargNetworkVisual } from "@/components/projects/MargNetworkVisual";
import { PresentationVideoCard } from "@/components/projects/PresentationVideoCard";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useMounted } from "@/hooks/useMounted";
import type { HackathonCaseStudy } from "@/types/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface HackathonCaseStudyModalProps {
  study: HackathonCaseStudy | null;
  onClose: () => void;
}

interface LightboxAsset {
  src: string;
  alt: string;
  caption: string;
}

/**
 * Distinct cinematic fullscreen case-study modal for:
 * - HacXLerate 2026 Hyderabad Round (Top 8 Grand Finalists · Glitch Hunters · GrowthTrack)
 * - ByteBuilt 1.0 Chandigarh University (Top 100 → Top 40 → Offline Grand Finale · MARG)
 * Includes responsive editorial photo gallery, original MARG diagram,
 * and interactive fullscreen lightbox.
 */
export function HackathonCaseStudyModal({ study, onClose }: HackathonCaseStudyModalProps) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();
  const [lightbox, setLightbox] = useState<LightboxAsset | null>(null);

  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox) setLightbox(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [study, lightbox, onClose]);

  if (!mounted) return null;

  return createPortal(
    <>
      <AnimatePresence>
        {study && (
          <div className="fixed inset-0 z-[140] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              onClick={onClose}
              className="case-backdrop"
            />

            <motion.article
              role="dialog"
              aria-modal="true"
              aria-label={`${study.title} — ${study.projectName} case study`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
              className={cn("case-modal-panel", `case-theme-${study.themeAccent}`)}
            >
              {/* Top Cinematic Header */}
              <div className="case-header">
                <div className="case-header-left">
                  <div className="case-badges-row">
                    <span className="case-rank-chip">
                      {study.themeAccent === "cyan-violet" ? <Trophy size={13} /> : <Award size={13} />}
                      {study.rankBadge}
                    </span>
                    <span className="case-meta-chip">
                      <MapPin size={12} />
                      {study.location}
                    </span>
                    {study.team && (
                      <span className="case-meta-chip">
                        <Users size={12} />
                        Team: {study.team}
                      </span>
                    )}
                  </div>

                  <h2>{study.title}</h2>
                  <p className="case-project-line">
                    Project: <strong>{study.projectName}</strong> · {study.result}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="case-close-btn"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="case-body">
                {/* Problem & Overview */}
                <div className="case-two-col">
                  <div className="case-info-box">
                    <span className="case-section-label">Problem Addressed</span>
                    <p>{study.problem}</p>
                  </div>
                  <div className="case-info-box">
                    <span className="case-section-label">What {study.projectName} Does</span>
                    <p>{study.overview}</p>
                  </div>
                </div>

                {/* Key Features & Contribution */}
                <div className="case-two-col">
                  <div className="case-info-box">
                    <span className="case-section-label">
                      <Layers size={12} aria-hidden="true" />
                      Key Features
                    </span>
                    <ul className="case-feature-list">
                      {study.features.map((feat) => (
                        <li key={feat}>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="case-info-box is-contribution">
                    <span className="case-section-label">
                      <Database size={12} aria-hidden="true" />
                      My Contribution
                    </span>
                    <p>{study.contribution}</p>
                    {study.liveUrl && (
                      <div className="mt-4">
                        <Button
                          variant="primary"
                          size="sm"
                          href={study.liveUrl}
                          target="_blank"
                          rightIcon={<ArrowUpRight size={14} />}
                        >
                          Open Live Project
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Visual Showcase — Real Project Screenshot or Original MARG Diagram */}
                {study.projectScreenshots && study.projectScreenshots.length > 0 && (
                  <div className="case-gallery-section">
                    <span className="case-section-label">Project Screenshots</span>
                    <div className="case-shots-grid">
                      {study.projectScreenshots.map((shot) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setLightbox(shot)}
                          className="case-photo-card is-wide is-compact-shot"
                        >
                          <div className="case-photo-frame is-contain">
                            <Image
                              src={shot.src}
                              alt={shot.alt}
                              width={1440}
                              height={900}
                              className="case-photo-img is-contain-img"
                            />
                            <span className="case-zoom-hint">
                              <Maximize2 size={13} />
                              Expand
                            </span>
                          </div>
                          <span className="case-photo-caption">{shot.caption}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {study.id === "marg-chandigarh" && (
                  <div className="case-gallery-section">
                    <span className="case-section-label">Emergency Routing Concept Visualization</span>
                    <MargNetworkVisual />
                  </div>
                )}

                {/* Genuine Hackathon Photography Gallery (Compact Balanced Grid) */}
                <div className="case-gallery-section">
                  <span className="case-section-label">
                    <Camera size={12} aria-hidden="true" />
                    Hackathon Photography Gallery
                  </span>

                  {study.eventPhotos.length > 0 && (
                    <div className="case-editorial-gallery is-compact-gallery">
                      {study.eventPhotos.map((photo) => {
                        const isDocumentOrAward =
                          photo.caption.toLowerCase().includes("certificate") ||
                          photo.caption.toLowerCase().includes("trophy") ||
                          photo.caption.toLowerCase().includes("badges");
                        return (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() => setLightbox(photo)}
                            className={cn(
                              "case-photo-card is-compact-card",
                              isDocumentOrAward && "is-doc-card"
                            )}
                          >
                            <div
                              className={cn(
                                "case-photo-frame",
                                isDocumentOrAward && "is-contain"
                              )}
                            >
                              <Image
                                src={photo.src}
                                alt={photo.alt}
                                width={photo.aspect === "portrait" ? 900 : 1200}
                                height={photo.aspect === "portrait" ? 1200 : 800}
                                className={cn(
                                  "case-photo-img",
                                  isDocumentOrAward && "is-contain-img"
                                )}
                              />
                              <span className="case-zoom-hint">
                                <Maximize2 size={12} />
                                View
                              </span>
                            </div>
                            <span className="case-photo-caption">{photo.caption}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {study.missingPhotoLabels.length > 0 && (
                    <div className="case-missing-grid">
                      {study.missingPhotoLabels.map((label) => (
                        <div key={label} className="case-missing-slot">
                          <Camera size={18} aria-hidden="true" />
                          <strong>Photograph needed</strong>
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Presentation Video — ALWAYS the FINAL media item AFTER all photographs */}
                {study.presentationVideo && (
                  <div className="case-gallery-section case-final-video-block">
                    <span className="case-section-label">Watch Our Project Presentation</span>
                    <PresentationVideoCard video={study.presentationVideo} />
                  </div>
                )}
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="project-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightbox(null)}
              aria-label="Close enlarged photograph"
            >
              <X size={20} />
            </button>
            <div className="lightbox-img-shell" onClick={(e) => e.stopPropagation()}>
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1440}
                height={1080}
                className="lightbox-img"
              />
              <p className="lightbox-caption">{lightbox.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
}
