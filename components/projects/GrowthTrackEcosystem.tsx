"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Building2,
  ClipboardCheck,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

const ROLES = [
  { id: "students", label: "Students", note: "Track attendance & marks", icon: GraduationCap, x: 18, y: 28 },
  { id: "teachers", label: "Teachers", note: "Create action plans", icon: BookOpen, x: 82, y: 24 },
  { id: "faculty", label: "Faculty", note: "Monitor performance", icon: Users, x: 16, y: 76 },
  { id: "hod", label: "HODs", note: "Department oversight", icon: Building2, x: 50, y: 86 },
  { id: "tpo", label: "TPO", note: "Assess placement readiness", icon: Briefcase, x: 84, y: 74 },
] as const;

export interface GrowthTrackEcosystemProps {
  compact?: boolean;
  onExpand?: () => void;
  className?: string;
}

/**
 * Miniature 3D Student-Success Ecosystem concept visual for GrowthTrack.
 * Shows the connected role-based campus network (Students, Teachers, Faculty, HODs, TPO)
 * and floating progress sphere — no fabricated metrics or fake dashboard numbers.
 */
export function GrowthTrackEcosystem({
  compact = false,
  onExpand,
  className,
}: GrowthTrackEcosystemProps) {
  const reduceMotion = useReducedMotionSafe();
  const [activeRole, setActiveRole] = useState<string>("students");
  const current = ROLES.find((r) => r.id === activeRole) ?? ROLES[0];

  return (
    <div
      className={cn("gt-ecosystem-shell", compact && "is-compact", className)}
      onClick={onExpand}
    >
      <div className="gt-eco-header">
        <span className="gt-eco-pill">
          <Sparkles size={11} aria-hidden="true" />
          3D Campus Ecosystem
        </span>
        {!compact && <span className="gt-eco-sub">Role-based connected network</span>}
      </div>

      <div className="gt-eco-stage">
        {/* SVG relationship lines linking campus hub to each role */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="gt-eco-lines" aria-hidden="true">
          {ROLES.map((role) => (
            <line
              key={role.id}
              x1="50"
              y1="48"
              x2={role.x}
              y2={role.y}
              className={cn("gt-eco-line", activeRole === role.id && "is-active")}
            />
          ))}
        </svg>

        {/* Central Glass Campus Progress Sphere */}
        <div className={cn("gt-campus-core", !reduceMotion && "is-floating")} aria-hidden="true">
          <span className="gt-core-ring" />
          <div className="gt-core-sphere">
            <ClipboardCheck size={compact ? 15 : 18} />
            {!compact && <span>Readiness</span>}
          </div>
        </div>

        {/* Floating Role Nodes (non-interactive spans in compact preview cards to avoid nested buttons) */}
        {ROLES.map((role) => {
          const Icon = role.icon;
          const active = activeRole === role.id;

          if (compact) {
            return (
              <span
                key={role.id}
                style={{ left: `${role.x}%`, top: `${role.y}%` }}
                className={cn("gt-role-node is-static", active && "is-active")}
              >
                <Icon size={11} aria-hidden="true" />
                <span>{role.label}</span>
              </span>
            );
          }

          return (
            <motion.button
              key={role.id}
              type="button"
              style={{ left: `${role.x}%`, top: `${role.y}%` }}
              onMouseEnter={() => setActiveRole(role.id)}
              onFocus={() => setActiveRole(role.id)}
              onClick={(e) => {
                e.stopPropagation();
                setActiveRole(role.id);
              }}
              whileHover={reduceMotion ? undefined : { scale: 1.08 }}
              aria-label={`${role.label}: ${role.note}`}
              className={cn("gt-role-node", active && "is-active")}
            >
              <Icon size={13} aria-hidden="true" />
              <span>{role.label}</span>
            </motion.button>
          );
        })}
      </div>

      {!compact && (
        <div className="gt-eco-footer">
          <strong>{current.label}:</strong> <span>{current.note}</span>
        </div>
      )}
    </div>
  );
}
