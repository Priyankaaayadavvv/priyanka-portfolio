"use client";

import Image from "next/image";
import { ArrowUpRight, Check, Eye, Layers } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MargNetworkVisual } from "@/components/projects/MargNetworkVisual";
import { GrowthTrackEcosystem } from "@/components/projects/GrowthTrackEcosystem";
import { GroceryStockLogo } from "@/components/projects/GroceryStockLogo";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

/**
 * Scroll-Stacking 3D Project View ("Stack view"):
 * Large full-width cards stack cleanly over each other via CSS sticky positioning
 * as the visitor scrolls — preserving every visual, description, tag, live link,
 * gallery modal trigger, and Project X-Ray trigger.
 */
export function ProjectStackView({
  projects,
  onInspect,
  onXRay,
}: {
  projects: Project[];
  onInspect: (project: Project) => void;
  onXRay: (project: Project) => void;
}) {
  return (
    <div className="proj-stack-list" role="list" aria-label="Stacked 3D project cards">
      {projects.map((project, idx) => {
        const shot = project.screenshots?.[0];
        const stickyTop = 92 + idx * 18;

        return (
          <article
            key={project.id}
            role="listitem"
            className={cn(
              "proj-stack-card",
              project.id === "growthtrack" && "is-featured"
            )}
            style={{ top: `${stickyTop}px`, zIndex: idx + 1 }}
          >
            <div className="proj-stack-media">
              {project.visualType === "grocerystock-logo" ? (
                <GroceryStockLogo compact className="is-panel" />
              ) : project.visualType === "growthtrack-ecosystem" ? (
                <GrowthTrackEcosystem compact className="is-panel" />
              ) : project.visualType === "marg-network" ? (
                <MargNetworkVisual compact className="is-panel" />
              ) : shot ? (
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1200}
                  height={760}
                  loading="lazy"
                  className="proj-stack-img"
                />
              ) : null}

              {project.liveStatus === "verified" && (
                <span className="universe-live-chip orbit-live-chip">Live</span>
              )}
              {project.id === "growthtrack" && (
                <span className="orbit-highlight-badge proj-stack-top8">Top 8</span>
              )}
            </div>

            <div className="proj-stack-content">
              <div className="proj-stack-head">
                <span className="orbit-cat-label">{project.shortLabel ?? "Project"}</span>
                <h3>{project.title}</h3>
              </div>

              <p className="orbit-detail-desc">{project.description}</p>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="orbit-detail-highlights">
                  {project.highlights.slice(0, 3).map((h) => (
                    <li key={h}>
                      <Check size={14} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="universe-panel-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="universe-mini-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="proj-stack-actions">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onInspect(project)}
                  leftIcon={<Eye size={14} />}
                >
                  View details &amp; gallery
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onXRay(project)}
                  leftIcon={<Layers size={14} />}
                >
                  See how it&apos;s built
                </Button>
                {project.liveUrl && project.liveStatus === "verified" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    href={project.liveUrl}
                    target="_blank"
                    rightIcon={<ArrowUpRight size={14} />}
                  >
                    Open live site
                  </Button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
