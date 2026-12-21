"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
}

const COLORS = ["#22D3EE", "#A855F7", "#FF6B4A", "#F2F6FF"];

/**
 * Global interactive click effect engine:
 * Every click spawns a luminous particle burst + expanding energy shockwave ring.
 * Uses pointer-events: none so it never intercepts buttons or links.
 */
export function ClickEffectsEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: BurstParticle[] = [];
    const waves: Shockwave[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawn = (x: number, y: number, strong: boolean) => {
      const count = strong ? 18 : 11;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = (strong ? 2.4 : 1.5) + Math.random() * (strong ? 3.8 : 2.2);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 34 + Math.random() * 18,
          size: (strong ? 2.5 : 1.8) + Math.random() * 2.2,
          color: COLORS[i % COLORS.length],
        });
      }
      waves.push({
        x,
        y,
        radius: 6,
        maxRadius: strong ? 72 : 48,
        life: 0,
        maxLife: strong ? 28 : 22,
        color: strong ? "#22D3EE" : "#A855F7",
      });
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest("button, a, [role='button'], [role='tab']"));
      spawn(e.clientX, e.clientY, isInteractive);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("click", onClick);

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.life += 1;
        const p = w.life / w.maxLife;
        if (p >= 1) {
          waves.splice(i, 1);
          continue;
        }
        const r = w.radius + (w.maxRadius - w.radius) * (1 - Math.pow(1 - p, 3));
        ctx.strokeStyle = w.color;
        ctx.globalAlpha = (1 - p) * 0.7;
        ctx.lineWidth = 2 * (1 - p) + 0.5;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += 1;
        const p = pt.life / pt.maxLife;
        if (p >= 1) {
          particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.94;
        pt.vy *= 0.94;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = 1 - p;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * (1 - p * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", onClick);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return <canvas ref={canvasRef} className="click-effects-canvas" aria-hidden="true" />;
}
