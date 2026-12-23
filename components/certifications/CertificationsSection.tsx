"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from "lucide-react";
import { useMounted } from "@/hooks/useMounted";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { certificationsList } from "@/data/portfolio";
import type { CertificationItem } from "@/types/portfolio";
import { EASE_EDITORIAL, SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * 3D Perspective Certificate Gallery Card with REAL visible uncropped thumbnail.
 * Supports all 7 real WebP certificate scans plus a crisp PDF cover for NPTEL DBMS.
 */
function CertGalleryCard({
  cert,
  index,
  onOpen,
}: {
  cert: CertificationItem;
  index: number;
  onOpen: () => void;
}) {
  const reduceMotion = useReducedMotionSafe();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING_TILT);
  const sy = useSpring(py, SPRING_TILT);
  const rotateX = useTransform(sy, [0, 1], [6, -6]);
  const rotateY = useTransform(sx, [0, 1], [-7, 7]);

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
    <motion.article
      role="listitem"
      initial={reduceMotion ? false : { opacity: 0.3, y: 20, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.24), ease: EASE_EDITORIAL }}
      style={{ transformPerspective: 1000 }}
      className="cert-3d-slot"
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="cert-stack-card"
      >
        <span className="cert-stack-back" aria-hidden="true" />

        <div className="cert-stack-front">
          {/* Visible uncropped real certificate thumbnail */}
          <button
            type="button"
            onClick={onOpen}
            className="cert-thumb-btn"
            aria-label={`Preview ${cert.title} certificate from ${cert.issuer}`}
          >
            {cert.fileType === "pdf" ? (
              <div className="cert-pdf-thumb">
                <FileText size={28} aria-hidden="true" />
                <span className="cert-pdf-thumb-label">Official PDF</span>
                <span className="cert-pdf-thumb-sub">{cert.issuer}</span>
              </div>
            ) : (
              <Image
                src={cert.imagePath}
                alt={`${cert.title} certificate issued by ${cert.issuer}`}
                width={640}
                height={440}
                loading="lazy"
                className="cert-thumb-img"
              />
            )}
            <span className="cert-thumb-cat">{cert.category}</span>
          </button>

          <div className="cert-stack-body">
            <div className="cert-stack-meta">
              <strong>{cert.issuer}</strong>
              {cert.issuedDate && <span>{cert.issuedDate}</span>}
            </div>
            <h3>{cert.title}</h3>

            <div className="cert-stack-actions">
              <button
                type="button"
                onClick={onOpen}
                className="cert-action-view"
              >
                <Eye size={14} aria-hidden="true" />
                <span>View Certificate</span>
              </button>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="cert-action-verify"
                  aria-label={`Verify ${cert.title} certificate from ${cert.issuer} (opens in a new tab)`}
                >
                  <span>Verify Certificate</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

/**
 * 3D Perspective Credentials Gallery with visible real thumbnails for all 8 certificates.
 * Clicking any thumbnail or "View Certificate" opens the uncropped modal preview
 * (with embedded PDF preview for NPTEL DBMS, Prev/Next navigation, and Escape close).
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
      className="section certifications-section cert-3d-section"
      aria-label="Certifications"
    >
      <div className="cert-inner">
        <header className="section-header-clean">
          <h2>Certifications &amp; verified learning</h2>
          <p>
            Select any thumbnail to inspect the full certificate in an uncropped viewer,
            including embedded PDF preview and official verification links where available.
          </p>
        </header>

        <div className="cert-3d-grid" role="list" aria-label="List of 8 certifications">
          {certificationsList.map((cert, idx) => (
            <CertGalleryCard
              key={cert.id}
              cert={cert}
              index={idx}
              onOpen={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Full uncropped certificate preview modal */}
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
                transition={{ duration: 0.2 }}
                onClick={() => setActiveIndex(null)}
              >
                <motion.div
                  className={cn("cert-viewer-dialog", activeCert.fileType === "pdf" && "is-pdf")}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="cert-viewer-header">
                    <div className="cert-viewer-title-block">
                      <span className="cert-viewer-count">
                        {activeIndex + 1} / {certificationsList.length} · {activeCert.category}
                      </span>
                      <h3>{activeCert.title}</h3>
                      <p>
                        {activeCert.issuer}
                        {activeCert.issuedDate ? ` · ${activeCert.issuedDate}` : ""}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="cert-viewer-close"
                      onClick={() => setActiveIndex(null)}
                      aria-label="Close certificate preview"
                    >
                      <X size={20} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="cert-viewer-stage">
                    {activeCert.fileType === "pdf" ? (
                      <div className="cert-pdf-wrap">
                        <iframe
                          src={`${activeCert.imagePath}#view=FitH`}
                          title={`${activeCert.title} PDF`}
                          className="cert-pdf-frame"
                        />
                        <div className="cert-pdf-fallback-bar">
                          <a
                            href={activeCert.imagePath}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="cert-action-view"
                          >
                            <ExternalLink size={14} aria-hidden="true" />
                            <span>Open PDF</span>
                          </a>
                          <a
                            href={activeCert.imagePath}
                            download
                            className="cert-action-verify"
                          >
                            <Download size={14} aria-hidden="true" />
                            <span>Download PDF</span>
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="cert-img-stage-inner">
                        <Image
                          src={activeCert.imagePath}
                          alt={`${activeCert.title} certificate from ${activeCert.issuer}`}
                          width={1200}
                          height={840}
                          className="cert-modal-img"
                        />
                      </div>
                    )}
                  </div>

                  <div className="cert-viewer-footer">
                    <div className="cert-nav-group">
                      <button
                        type="button"
                        onClick={goPrev}
                        className="cert-nav-btn"
                        aria-label="Previous certificate"
                      >
                        <ChevronLeft size={16} aria-hidden="true" />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        className="cert-nav-btn"
                        aria-label="Next certificate"
                      >
                        <span>Next</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </button>
                    </div>

                    {activeCert.credentialUrl && (
                      <a
                        href={activeCert.credentialUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="cert-action-verify"
                      >
                        <span>Verify Certificate</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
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
