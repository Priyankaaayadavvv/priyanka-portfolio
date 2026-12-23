"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Code2,
  Database,
  Layers,
  Layout,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { MargNetworkVisual } from "@/components/projects/MargNetworkVisual";
import { GrowthTrackEcosystem } from "@/components/projects/GrowthTrackEcosystem";
import { GroceryStockLogo } from "@/components/projects/GroceryStockLogo";
import { useMounted } from "@/hooks/useMounted";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { Project } from "@/types/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

type LayerId = "interface" | "features" | "technologies" | "data";

interface XRayLayer {
  id: LayerId;
  label: string;
  icon: typeof Layout;
  accent: "primary" | "mint" | "coral";
}

/**
 * Interactive 3D Project X-Ray ("See how it's built").
 * Splits each project strictly into verified facts from portfolio data —
 * skips any layer with no information and never invents architecture.
 */
export function ProjectXRayModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotionSafe();

  const [selectedLayer, setSelectedLayer] = useState<LayerId>("interface");
  const [exploded, setExploded] = useState(true);
  const [rot, setRot] = useState({ x: 24, y: -26 });
  const dragRef = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);

  const layers = useMemo<XRayLayer[]>(() => {
    if (!project) return [];
    const list: XRayLayer[] = [];

    const hasVisual =
      Boolean(project.screenshots?.[0]) ||
      project.visualType === "grocerystock-logo" ||
      project.visualType === "growthtrack-ecosystem" ||
      project.visualType === "marg-network";
    if (hasVisual) {
      list.push({ id: "interface", label: "Interface", icon: Layout, accent: "primary" });
    }

    if (project.highlights && project.highlights.length > 0) {
      list.push({ id: "features", label: "Features", icon: Sparkles, accent: "mint" });
    }

    const tech = project.stack ?? project.tags ?? [];
    if (tech.length > 0) {
      list.push({ id: "technologies", label: "Technologies", icon: Code2, accent: "primary" });
    }

    const hasDataNote =
      Boolean(project.liveStatusNote) ||
      project.tags.some((t) => /database|supabase|sql/i.test(t));
    if (hasDataNote) {
      list.push({ id: "data", label: "Data & Notes", icon: Database, accent: "coral" });
    }

    return list;
  }, [project]);

  // Reset cleanly whenever opening a new project
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reset = requestAnimationFrame(() => {
      setSelectedLayer(layers[0]?.id ?? "interface");
      setExploded(true);
      setRot({ x: 24, y: -26 });
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(reset);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, layers, onClose]);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("button")) return;
    dragRef.current = { x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    setRot({
      x: Math.max(-28, Math.min(48, d.rx - dy * 0.25)),
      y: Math.max(-62, Math.min(62, d.ry + dx * 0.3)),
    });
  }

  function onPointerEnd(e: PointerEvent<HTMLDivElement>) {
    if (dragRef.current && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
  }

  if (!mounted) return null;

  const activeLayerObj = layers.find((l) => l.id === selectedLayer) ?? layers[0];

  return createPortal(
    <AnimatePresence>
      {project && activeLayerObj && (
        <motion.div
          className="xray-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Project X-Ray for ${project.title}`}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="xray-dialog"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="xray-header">
              <div>
                <span className="xray-kicker">
                  <Layers size={13} aria-hidden="true" />
                  <span>Project X-Ray</span>
                </span>
                <h3>{project.title}</h3>
              </div>

              <div className="xray-header-actions">
                <button
                  type="button"
                  className="xray-util-btn"
                  onClick={() => setExploded((v) => !v)}
                  aria-pressed={exploded}
                >
                  {exploded ? "Stack layers" : "Explode layers"}
                </button>
                <button
                  type="button"
                  className="xray-util-btn"
                  onClick={() => setRot({ x: 24, y: -26 })}
                  aria-label="Reset 3D view"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  className="xray-close-btn"
                  onClick={onClose}
                  aria-label="Close Project X-Ray"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="xray-body">
              {/* Interactive 3D Floating Glass Layer Stack */}
              <div
                className="xray-stage"
                onPointerDown={reduceMotion ? undefined : onPointerDown}
                onPointerMove={reduceMotion ? undefined : onPointerMove}
                onPointerUp={reduceMotion ? undefined : onPointerEnd}
                onPointerCancel={reduceMotion ? undefined : onPointerEnd}
              >
                <motion.div
                  className="xray-stack"
                  animate={
                    reduceMotion
                      ? { rotateX: 0, rotateY: 0 }
                      : { rotateX: rot.x, rotateY: rot.y }
                  }
                  transition={{ type: "spring", stiffness: 180, damping: 24 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {layers.map((layer, idx) => {
                    const isPicked = layer.id === activeLayerObj.id;
                    const mid = (layers.length - 1) / 2;
                    const offset = (mid - idx) * (exploded ? 56 : 12);
                    const Icon = layer.icon;

                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setSelectedLayer(layer.id)}
                        aria-pressed={isPicked}
                        className={cn(
                          "xray-plane",
                          `accent-${layer.accent}`,
                          isPicked && "is-picked"
                        )}
                        style={{
                          transform: reduceMotion
                            ? undefined
                            : `translateZ(${offset + (isPicked && exploded ? 18 : 0)}px)`,
                        }}
                      >
                        <div className="xray-plane-bar">
                          <Icon size={13} aria-hidden="true" />
                          <span>{layer.label}</span>
                        </div>

                        {layer.id === "interface" && (
                          <div className="xray-plane-media">
                            {project.screenshots?.[0] ? (
                              <Image
                                src={project.screenshots[0].src}
                                alt={project.screenshots[0].alt}
                                width={640}
                                height={400}
                                className="xray-shot-img"
                              />
                            ) : project.visualType === "growthtrack-ecosystem" ? (
                              <GrowthTrackEcosystem compact className="is-panel" />
                            ) : project.visualType === "grocerystock-logo" ? (
                              <GroceryStockLogo compact className="is-panel" />
                            ) : (
                              <MargNetworkVisual compact className="is-panel" />
                            )}
                          </div>
                        )}

                        {layer.id === "features" && (
                          <ul className="xray-plane-list">
                            {(project.highlights ?? []).slice(0, 3).map((h) => (
                              <li key={h}>
                                <Check size={11} aria-hidden="true" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {layer.id === "technologies" && (
                          <div className="xray-plane-tags">
                            {(project.stack ?? project.tags).map((t) => (
                              <span key={t}>{t}</span>
                            ))}
                          </div>
                        )}

                        {layer.id === "data" && (
                          <p className="xray-plane-note">
                            {project.liveStatusNote ?? project.description}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </motion.div>

                <span className="xray-drag-hint" aria-hidden="true">
                  Drag to rotate · Tap any layer
                </span>
              </div>

              {/* Layer Details Side Readout */}
              <div className="xray-details">
                <div className="xray-tabs" role="tablist" aria-label="Project X-Ray layers">
                  {layers.map((layer) => {
                    const Icon = layer.icon;
                    const active = layer.id === activeLayerObj.id;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedLayer(layer.id)}
                        className={cn("xray-tab", active && "is-active")}
                      >
                        <Icon size={14} aria-hidden="true" />
                        <span>{layer.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="xray-readout" aria-live="polite">
                  {activeLayerObj.id === "interface" && (
                    <>
                      <h4>Interface</h4>
                      <p>
                        {project.screenshots?.[0]?.caption ??
                          project.placeholderTitle ??
                          project.shortLabel}
                      </p>
                    </>
                  )}

                  {activeLayerObj.id === "features" && (
                    <>
                      <h4>Features</h4>
                      <ul>
                        {(project.highlights ?? []).map((h) => (
                          <li key={h}>
                            <Check size={14} aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {activeLayerObj.id === "technologies" && (
                    <>
                      <h4>Technologies</h4>
                      <div className="xray-chip-row">
                        {(project.stack ?? project.tags).map((t) => (
                          <span key={t} className="xray-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  {activeLayerObj.id === "data" && (
                    <>
                      <h4>Data &amp; Notes</h4>
                      <p>{project.liveStatusNote ?? project.description}</p>
                      {project.tags.some((t) => /database|supabase/i.test(t)) && (
                        <p className="xray-subnote">
                          Listed data technology:{" "}
                          <strong>
                            {project.tags.filter((t) => /database|supabase/i.test(t)).join(", ")}
                          </strong>
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
