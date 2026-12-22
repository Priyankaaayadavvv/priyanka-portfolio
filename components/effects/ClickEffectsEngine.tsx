"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useTheme } from "@/hooks/useTheme";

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

const LIGHT_COLORS = ["#D895A5", "#B8A5D0", "#DDB4A0", "#9AB8A5"];
const DARK_COLORS = ["#A6B69B", "#CDBB91", "#9C9B70", "#C5C9B9"];

/**
 * Subtle theme-aware click ripple on interactive controls.
 * Light mode: soft pastel blush/lavender/peach/sage.
 * Dark mode (Midnight Forest): calm sage/champagne/olive.
 */
export function ClickEffectsEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const { isDark } = useTheme();
  const darkRef = useRef(isDark);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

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
      if (!strong) return;
      const palette = darkRef.current ? DARK_COLORS : LIGHT_COLORS;
      const count = 8;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 1.4 + Math.random() * 2.0;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 26 + Math.random() * 14,
          size: 1.6 + Math.random() * 1.6,
          color: palette[i % palette.length],
        });
      }
      waves.push({
        x,
        y,
        radius: 6,
        maxRadius: 46,
        life: 0,
        maxLife: 24,
        color: darkRef.current ? "#CDBB91" : "#C48495",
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
        ctx.globalAlpha = (1 - p) * 0.34;
        ctx.lineWidth = 1.3 * (1 - p) + 0.4;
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
        ctx.globalAlpha = (1 - p) * 0.58;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * (1 - p * 0.35), 0, Math.PI * 2);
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
