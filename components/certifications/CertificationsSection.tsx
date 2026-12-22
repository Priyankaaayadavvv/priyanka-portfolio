"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SectionTechBackdrop } from "@/components/effects/SectionTechBackdrop";
import { useMounted } from "@/hooks/useMounted";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { certificationsList } from "@/data/portfolio";
import type { CertificationItem } from "@/types/portfolio";
import { EASE_EDITORIAL, SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CERT_ICONS: Record<string, typeof Sparkles> = {
  "mongodb-ai-data-strategy": Sparkles,
  "aws-cloud-developing": Cloud,
  "aws-machine-learning-foundations": BrainCircuit,
  "datacamp-machine-learning-engineer": BrainCircuit,
  "cisco-ethical-hacker": ShieldCheck,
  "datacamp-data-analyst-python": BarChart3,
  "nptel-constitution-law-public-administration": Scale,
  "nptel-database-management-system": Database,
};

function CertLibraryRow({
  cert,
  index,
  onOpen,
}: {
  cert: CertificationItem;
  index: number;
  onOpen: () => void;
}) {
  const reduceMotion = useReducedMotionSafe();
  const Icon = CERT_ICONS[cert.id] ?? Sparkles;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING_TILT);
  const sy = useSpring(py, SPRING_TILT);

  const rotateX = useTransform(sy, [0, 1], [3.5, -3.5]);
  const rotateY = useTransform(sx, [0, 1], [-2.5, 2.5]);

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    py.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      role="listitem"
      initial={reduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -18 : 18, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.46, delay: Math.min(index * 0.045, 0.28), ease: EASE_EDITORIAL }}
      className="perspective-stage"
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={reduceMotion ? undefined : { y: -3, scale: 1.008 }}
        transition={SPRING_TILT}
        className={cn("cert-lib-row", `cert-tone-${cert.accent}`)}
      >
        <span className="cert-lib-accent-rail" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpen}
          className="cert-lib-trigger"
          aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
        >
          <span className="cert-lib-icon" aria-hidden="true">
            <Icon size={20} />
          </span>

          <span className="cert-lib-main">
            <span className="cert-lib-title">{cert.title}</span>
            <span className="cert-lib-sub">
              <strong className="cert-lib-issuer">{cert.issuer}</strong>
              {cert.issuedDate && (
                <>
                  <span className="cert-lib-dot" aria-hidden="true">·</span>
                  <span>{cert.issuedDate}</span>
                </>
              )}
            </span>
          </span>

          <span className="cert-lib-meta">
            <span className="cert-lib-category">{cert.category}</span>
            {cert.fileType === "pdf" && (
              <span className="cert-lib-format">
                <FileText size={11} aria-hidden="true" />
                PDF
              </span>
            )}
          </span>

          <span className="cert-lib-cta" aria-hidden="true">
            <Eye size={14} />
            <span>View Certificate</span>
          </span>
        </button>

        {cert.credentialUrl ? (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="cert-lib-verify"
            aria-label={`Verify ${cert.title} certificate from ${cert.issuer} (opens in a new tab)`}
            onClick={(e) => e.stopPropagation()}
          >
            <span>Verify Certificate</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : (
          <span className="cert-lib-slot-spacer" aria-hidden="true">
            <FileText size={12} />
            <span>{cert.fileType === "pdf" ? "PDF Document" : "Original Scan"}</span>
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Interactive Credentials Library:
 * - Clean vertical list of all 8 verified certificates (no crowded image grid).
 * - Clicking any row opens a smooth fullscreen-capable modal supporting WebP/JPG/PNG and embedded PDF.
 * - Includes Previous/Next navigation, keyboard arrows, Escape close, and real Credly verification links.
 */
export function CertificationsSection() {
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeCert = activeIndex !== null ? certificationsList[activeIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + certificationsList.length) % certificationsList.length
    );
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % certificationsList.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, goPrev, goNext]);

  return (
    <section
      id="certifications"
      className="section certifications-section"
      aria-label="Certifications"
    >
      <div className="cert-bg-glow" aria-hidden="true" />
      <SectionTechBackdrop variant="vault-grid" />

      <Reveal>
        <SectionHeading
          eyebrow="Credentials Library"
          title="Certifications & verified learning"
          description="Select any credential below to open its full certificate inside an interactive viewer — supporting high-resolution images, embedded PDF preview, and verified Credly links."
          className="mb-10"
        />

        <div className="cert-lib-shell">
          <div
            className="cert-lib-list"
            role="list"
            aria-label="List of 8 certifications"
          >
            {certificationsList.map((cert, idx) => (
              <CertLibraryRow
                key={cert.id}
                cert={cert}
                index={idx}
                onOpen={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </Reveal>

      {/* Interactive Certificate Preview Modal (Images + Embedded PDF) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeCert && activeIndex !== null && (
              <motion.div
                className="cert-viewer-overlay"
                role="dialog"
                aria-modal="true"
                aria-label={`${activeCert.title} — ${activeCert.issuer}`}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setActiveIndex(null)}
              >
                <motion.div
                  className={cn("cert-viewer-dialog", `cert-tone-${activeCert.accent}`)}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Viewer Header */}
                  <div className="cert-viewer-header">
                    <div className="cert-viewer-title-group">
                      <span className="cert-viewer-kicker">
                        <span className="cert-lib-category">{activeCert.category}</span>
                        <span className="cert-viewer-counter">
                          {activeIndex + 1} of {certificationsList.length}
                        </span>
                      </span>
                      <h3>{activeCert.title}</h3>
                      <p>
                        {activeCert.issuer}
                        {activeCert.issuedDate ? ` · ${activeCert.issuedDate}` : ""}
                      </p>
                    </div>

                    <div className="cert-viewer-top-actions">
                      <button
                        type="button"
                        onClick={goPrev}
                        className="cert-viewer-nav-btn"
                        aria-label="Previous certificate"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        className="cert-viewer-nav-btn"
                        aria-label="Next certificate"
                      >
                        <ChevronRight size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(null)}
                        className="cert-viewer-close-btn"
                        aria-label="Close certificate viewer"
                      >
                        <X size={19} />
                      </button>
                    </div>
                  </div>

                  {/* Viewer Body — Full Uncropped Image or Embedded PDF */}
                  <div className="cert-viewer-stage">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCert.id}
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.22 }}
                        className="cert-viewer-media-wrap"
                      >
                        {activeCert.fileType === "pdf" ? (
                          <div className="cert-pdf-shell">
                            <iframe
                              src={`${activeCert.imagePath}#view=FitH`}
                              title={`${activeCert.title} PDF certificate`}
                              className="cert-pdf-iframe"
                            />
                            <div className="cert-pdf-fallback-bar">
                              <span>
                                Having trouble scrolling the PDF on mobile?
                              </span>
                              <div className="cert-pdf-links">
                                <a
                                  href={activeCert.imagePath}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  className="cert-viewer-action-btn is-primary"
                                >
                                  <ExternalLink size={14} aria-hidden="true" />
                                  <span>Open PDF</span>
                                </a>
                                <a
                                  href={activeCert.imagePath}
                                  download
                                  className="cert-viewer-action-btn"
                                >
                                  <Download size={14} aria-hidden="true" />
                                  <span>Download</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <Image
                            src={activeCert.imagePath}
                            alt={`${activeCert.title} certificate issued by ${activeCert.issuer}`}
                            width={1600}
                            height={1130}
                            className="cert-viewer-img"
                          />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Viewer Footer */}
                  <div className="cert-viewer-footer">
                    <div className="cert-viewer-footer-hint">
                      Use ← / → arrows to browse · Press Esc to close
                    </div>

                    <div className="cert-viewer-footer-actions">
                      <a
                        href={activeCert.imagePath}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="cert-viewer-action-btn"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Open Full File</span>
                      </a>

                      {activeCert.credentialUrl && (
                        <a
                          href={activeCert.credentialUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="cert-viewer-action-btn is-primary"
                        >
                          <span>
                            {activeCert.credentialUrl.includes("credly.com")
                              ? "Verify on Credly"
                              : "Verify on NPTEL"}
                          </span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
