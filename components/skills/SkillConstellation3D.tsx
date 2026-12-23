"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { TechnicalSkillCategory } from "@/types/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

interface SkillPoint {
  skill: string;
  categoryId: string;
  x: number;
  y: number;
  z: number;
}

/**
 * Interactive 3D spherical constellation built from real approved skills.
 * Zero extra WebGL context — smooth CSS/SVG 3D projection that pauses off-screen,
 * on hover/focus/touch, and respects prefers-reduced-motion.
 */
export function SkillConstellation3D({
  categories,
  activeCategoryId,
  selectedSkill,
  onSelectCategory,
  onSelectSkill,
}: {
  categories: TechnicalSkillCategory[];
  activeCategoryId: string;
  selectedSkill: string | null;
  onSelectCategory: (categoryId: string) => void;
  onSelectSkill: (skill: string, categoryId: string) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [angles, setAngles] = useState({ rx: 0.28, ry: 0.4 });
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const pointerRef = useRef({ active: false, tx: 0, ty: 0 });

  // Place all real skills on an evenly distributed Fibonacci sphere
  const basePoints = useMemo<SkillPoint[]>(() => {
    const flat: Array<{ skill: string; categoryId: string }> = [];
    for (const cat of categories) {
      for (const skill of cat.skills) {
        flat.push({ skill, categoryId: cat.id });
      }
    }
    const n = flat.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return flat.map((item, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        ...item,
        x: Math.cos(theta) * r,
        y: y * 0.88,
        z: Math.sin(theta) * r,
      };
    });
  }, [categories]);

  // Connect skills inside the same category
  const edges = useMemo<Array<[number, number, string]>>(() => {
    const list: Array<[number, number, string]> = [];
    for (let i = 0; i < basePoints.length; i++) {
      for (let j = i + 1; j < basePoints.length; j++) {
        if (basePoints[i].categoryId === basePoints[j].categoryId) {
          list.push([i, j, basePoints[i].categoryId]);
        }
      }
    }
    return list;
  }, [basePoints]);

  // Pause automatically when off-screen
  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Gentle 3D rotation loop (paused when off-screen, hovered, focused, or reduced-motion)
  useEffect(() => {
    if (reduceMotion || paused || !inView) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      if (document.hidden) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAngles((prev) => ({
        rx: pointerRef.current.active
          ? prev.rx + (pointerRef.current.ty * 0.45 - prev.rx) * dt * 3
          : prev.rx + Math.sin(now * 0.0003) * dt * 0.08,
        ry: pointerRef.current.active
          ? prev.ry + (pointerRef.current.tx * 0.9 - prev.ry) * dt * 2.5
          : prev.ry + dt * 0.24,
      }));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion, paused, inView]);

  const projected = useMemo(() => {
    const cosY = Math.cos(angles.ry);
    const sinY = Math.sin(angles.ry);
    const cosX = Math.cos(angles.rx);
    const sinX = Math.sin(angles.rx);
    const radius = 148;
    const fov = 460;

    return basePoints.map((pt) => {
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;
      const scale = fov / (fov - z2 * radius);
      return {
        ...pt,
        sx: 50 + (x1 * radius * scale) / 3.9,
        sy: 50 + (y2 * radius * scale) / 3.5,
        depth: z2,
        scale,
        active: pt.categoryId === activeCategoryId,
      };
    });
  }, [basePoints, angles, activeCategoryId]);

  return (
    <div
      ref={hostRef}
      className="skill-constellation-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        pointerRef.current.active = false;
      }}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      onPointerMove={(e) => {
        if (reduceMotion || !hostRef.current) return;
        const r = hostRef.current.getBoundingClientRect();
        pointerRef.current.active = true;
        pointerRef.current.tx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        pointerRef.current.ty = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      }}
      aria-label="Interactive 3D skill constellation"
    >
      {/* Orbital guide rings */}
      <div className="sc-ring sc-ring-a" aria-hidden="true" />
      <div className="sc-ring sc-ring-b" aria-hidden="true" />

      {/* Connecting lines for active category */}
      <svg className="sc-lines-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {edges.map(([a, b, catId]) => {
          const isAct = catId === activeCategoryId;
          if (!isAct) return null;
          const pa = projected[a];
          const pb = projected[b];
          return (
            <line
              key={`${a}-${b}`}
              x1={pa.sx}
              y1={pa.sy}
              x2={pb.sx}
              y2={pb.sy}
              className="sc-edge-active"
            />
          );
        })}
      </svg>

      {/* Interactive 3D Nodes */}
      {projected.map((node) => {
        const isSelected = selectedSkill === node.skill;
        const opacity = isSelected ? 1 : node.active ? 1 : Math.max(0.28, 0.42 + (node.depth + 1) * 0.22);
        const zIndex = Math.round((node.depth + 2) * 10) + (isSelected ? 50 : node.active ? 30 : 0);

        return (
          <button
            key={`${node.categoryId}-${node.skill}`}
            type="button"
            aria-pressed={isSelected || node.active}
            onClick={() => {
              onSelectCategory(node.categoryId);
              onSelectSkill(node.skill, node.categoryId);
            }}
            className={cn(
              "sc-node-btn",
              node.active && "is-active",
              isSelected && "is-selected"
            )}
            style={{
              left: `${node.sx}%`,
              top: `${node.sy}%`,
              opacity,
              zIndex,
              transform: `translate(-50%, -50%) scale(${isSelected ? 1.18 : node.active ? 1.06 : Math.max(0.76, node.scale * 0.9)})`,
            }}
          >
            <span className="sc-node-dot" aria-hidden="true" />
            <span className="sc-node-label">{node.skill}</span>
          </button>
        );
      })}
    </div>
  );
}
