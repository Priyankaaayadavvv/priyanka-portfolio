"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Layers,
  LayoutGrid,
  X,
} from "lucide-react";
import { useMounted } from "@/hooks/useMounted";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { certificationsList } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Fanned 3D Certificate Deck & Spread Gallery:
 * - Starts as a stylish fanned 3D arc of all 8 real certificates with visible thumbnails.
 * - Hovering any fanned card brings it forward; clicking opens the full uncropped preview modal.
 * - Includes a crisp "Spread deck" / "Fan deck" toggle so recruiters can view all 8 at once.
 * - On mobile (< 768px), displays cleanly as a responsive card grid (zero overlap).
 */
export function CertificationsSection() {
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();
  const [deckOpen, setDeckOpen] = useState(false);
  const [dealt, setDealt] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeCert = activeIndex !== null ? certificationsList[activeIndex] ?? null : null;
  const total = certificationsList.length;
  const mid = (total - 1) / 2;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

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
      className="section certifications-section cert-deck-section"
      aria-label="Certifications"
    >
      <div className="cert-inner">
        <div className="cert-header-row">
          <header className="section-header-clean cert-header-clean">
            <h2>Certifications &amp; verified learning</h2>
            <p>
              Hover or click any card in the fanned 3D deck to inspect the full certificate,
              or spread all {total} certificates open at once.
            </p>
          </header>

          <button
            type="button"
            className={cn("cert-toggle-btn", deckOpen && "is-active")}
            onClick={() => setDeckOpen((prev) => !prev)}
            aria-pressed={deckOpen}
          >
            {deckOpen ? <Layers size={15} aria-hidden="true" /> : <LayoutGrid size={15} aria-hidden="true" />}
            <span>{deckOpen ? "Fan deck" : "Spread deck"}</span>
          </button>
        </div>

        {/* Desktop Fanned 3D Deck (deals into place once on scroll; collapses to grid when spread or on mobile) */}
        <motion.div
          className={cn("cert-deck-container", deckOpen && "is-spread")}
          role="list"
          aria-label={`Deck of ${total} certifications`}
          onViewportEnter={() => setDealt(true)}
          viewport={{ once: true, amount: 0.18 }}
        >
          {certificationsList.map((cert, idx) => {
            const offset = idx - mid;
            const isHovered = hoveredIdx === idx;
            const fanRotate = offset * 6.5;
            const fanX = offset * 74;
            const fanY = Math.abs(offset) * 14;
            const shouldDealStack = !dealt && !deckOpen && !reduceMotion;

            return (
              <motion.article
                key={cert.id}
                role="listitem"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                animate={
                  shouldDealStack
                    ? {
                        x: 0,
                        y: 26,
                        rotateZ: offset * 1.4,
                        rotateX: 16,
                        scale: 0.9,
                        opacity: 0.72,
                      }
                    : deckOpen || reduceMotion
                      ? { x: 0, y: 0, rotateZ: 0, rotateX: 0, scale: 1, opacity: 1 }
                      : {
                          x: fanX,
                          y: isHovered ? fanY - 38 : fanY,
                          rotateZ: isHovered ? 0 : fanRotate,
                          rotateX: 0,
                          scale: isHovered ? 1.07 : 1,
                          opacity: 1,
                        }
                }
                transition={{
                  duration: shouldDealStack ? 0.25 : dealt && !deckOpen && !isHovered ? 0.44 : 0.34,
                  delay: dealt && !deckOpen && hoveredIdx === null && !reduceMotion ? idx * 0.04 : 0,
                  ease: EASE_EDITORIAL,
                }}
                style={
                  deckOpen
                    ? undefined
                    : { zIndex: isHovered ? 40 : 10 + idx, transformPerspective: 1000 }
                }
                className={cn("cert-deck-card", isHovered && "is-lifted")}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="cert-thumb-btn"
                  aria-label={`Preview ${cert.title} certificate from ${cert.issuer}`}
                >
                  {cert.fileType === "pdf" ? (
                    <div className="cert-pdf-real-wrap">
                      <Image
                        src="/certificates/nptel-database-management-system-thumb.webp"
                        alt={`${cert.title} certificate page 1 preview issued by ${cert.issuer}`}
                        width={1200}
                        height={848}
                        loading="lazy"
                        className="cert-thumb-img"
                      />
                      <span className="cert-pdf-badge">
                        <FileText size={11} aria-hidden="true" />
                        <span>PDF</span>
                      </span>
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
                      onClick={() => setActiveIndex(idx)}
                      className="cert-action-view"
                    >
                      <Eye size={13} aria-hidden="true" />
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
              </motion.article>
            );
          })}
        </motion.div>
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
                        {activeIndex + 1} / {total} · {activeCert.category}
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
