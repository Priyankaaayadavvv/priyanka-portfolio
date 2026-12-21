"use client";

import { motion } from "framer-motion";
import { Radio, ShieldAlert } from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

const NODES = [
  { id: "A", x: 64, y: 170, label: "Origin", sub: "Ambulance", role: "start" },
  { id: "B", x: 168, y: 78, label: "Junc B", sub: "w: 3", role: "path" },
  { id: "C", x: 196, y: 206, label: "Junc C", sub: "Heavy", role: "alt" },
  { id: "D", x: 304, y: 112, label: "Junc D", sub: "w: 2", role: "path" },
  { id: "E", x: 326, y: 222, label: "Junc E", sub: "w: 6", role: "alt" },
  { id: "F", x: 432, y: 136, label: "Priority", sub: "w: 1", role: "path" },
  { id: "G", x: 528, y: 90, label: "Hospital", sub: "Target", role: "end" },
] as const;

const EDGES = [
  { from: "A", to: "B", cost: "3", priority: true },
  { from: "A", to: "C", cost: "8", priority: false },
  { from: "B", to: "D", cost: "2", priority: true },
  { from: "B", to: "C", cost: "4", priority: false },
  { from: "C", to: "E", cost: "5", priority: false },
  { from: "D", to: "F", cost: "1", priority: true },
  { from: "D", to: "E", cost: "6", priority: false },
  { from: "E", to: "F", cost: "4", priority: false },
  { from: "F", to: "G", cost: "2", priority: true },
] as const;

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

const PRIORITY_PATH = "M 64 170 L 168 78 L 304 112 L 432 136 L 528 90";

export interface MargNetworkVisualProps {
  compact?: boolean;
  className?: string;
}

/**
 * Original concept visualization of MARG's Dijkstra priority-scored emergency traffic routing.
 * Clearly labeled as a concept diagram — NOT a fabricated dashboard screenshot.
 */
export function MargNetworkVisual({ compact = false, className }: MargNetworkVisualProps) {
  const reduceMotion = useReducedMotionSafe();

  return (
    <div className={cn("marg-visual-shell", compact && "is-compact", className)}>
      <div className="marg-visual-header">
        <span className="marg-visual-badge">
          <Radio size={12} aria-hidden="true" />
          Concept Visualization
        </span>
        <span className="marg-visual-meta">
          <ShieldAlert size={12} aria-hidden="true" />
          Dijkstra Priority Routing
        </span>
      </div>

      <div className="marg-svg-wrap">
        <svg
          viewBox="0 0 592 276"
          className="marg-network-svg"
          role="img"
          aria-label="Concept diagram illustrating Dijkstra shortest-path priority routing between origin and hospital"
        >
          <defs>
            <linearGradient id="marg-route-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FB7185" />
            </linearGradient>
            <filter id="marg-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle city-grid backdrop */}
          <g className="marg-grid-lines" opacity="0.28">
            <line x1="0" y1="68" x2="592" y2="68" />
            <line x1="0" y1="138" x2="592" y2="138" />
            <line x1="0" y1="208" x2="592" y2="208" />
            <line x1="118" y1="0" x2="118" y2="276" />
            <line x1="236" y1="0" x2="236" y2="276" />
            <line x1="354" y1="0" x2="354" y2="276" />
            <line x1="472" y1="0" x2="472" y2="276" />
          </g>

          {/* Alternate non-priority road edges */}
          {EDGES.map((edge) => {
            const a = NODE_MAP[edge.from];
            const b = NODE_MAP[edge.to];
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2 - 8;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={cn("marg-edge-line", edge.priority && "is-priority-base")}
                />
                {!compact && (
                  <g transform={`translate(${mx}, ${my})`}>
                    <rect
                      x="-11"
                      y="-9"
                      width="22"
                      height="16"
                      rx="4"
                      className="marg-weight-pill"
                    />
                    <text textAnchor="middle" y="3" className="marg-weight-text">
                      {edge.cost}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Highlighted shortest priority emergency route */}
          <motion.path
            d={PRIORITY_PATH}
            fill="none"
            stroke="url(#marg-route-grad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#marg-glow)"
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Flowing emergency signal pulse */}
          {!reduceMotion && (
            <path
              d={PRIORITY_PATH}
              fill="none"
              stroke="#FFF0E8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="10 68"
              className="marg-route-pulse"
            />
          )}

          {/* Graph nodes */}
          {NODES.map((node) => {
            const isActive = node.role === "start" || node.role === "path" || node.role === "end";
            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                {(node.role === "start" || node.role === "end") && (
                  <circle
                    r="18"
                    className={cn(
                      "marg-node-halo",
                      node.role === "end" ? "is-end" : "is-start"
                    )}
                  />
                )}
                <circle
                  r={node.role === "start" || node.role === "end" ? 11 : 8}
                  className={cn(
                    "marg-node-dot",
                    isActive ? "is-active" : "is-alt",
                    node.role === "end" && "is-end"
                  )}
                />
                <text y="24" textAnchor="middle" className="marg-node-label">
                  {node.label}
                </text>
                {!compact && (
                  <text y="36" textAnchor="middle" className="marg-node-sub">
                    {node.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {!compact && (
        <div className="marg-visual-footer">
          <span>
            <i className="marg-legend-dot is-route" aria-hidden="true" />
            Priority shortest path (total weight: 8)
          </span>
          <span>
            <i className="marg-legend-dot is-alt" aria-hidden="true" />
            Alternate graph edges
          </span>
        </div>
      )}
    </div>
  );
}
