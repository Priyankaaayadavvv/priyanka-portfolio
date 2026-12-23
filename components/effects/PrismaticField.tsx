"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useTheme } from "@/hooks/useTheme";

/**
 * Refined, soft atmospheric light orbs & warm dust motes.
 * Adapts gently between Warm Ivory/Blush/Sage (light) and Midnight Pine/Champagne (dark).
 * Zero harsh neon or rainbow effects.
 */
export function PrismaticField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const { isDark } = useTheme();
  const darkRef = useRef(isDark);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    let scrollY = window.scrollY;

    const mobile = window.innerWidth < 768;
    const count = mobile ? 14 : 28;

    const lightPalette = ["184,128,130", "104,125,106", "181,153,111"];
    const darkPalette = ["201,173,130", "143,168,142", "184,134,99"];

    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.35 + Math.random() * 0.85,
      r: 0.9 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.00009,
      vy: -0.00004 - Math.random() * 0.00009,
      idx: i % 3,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX / Math.max(1, w) - 0.5) * 26;
      tmy = (e.clientY / Math.max(1, h) - 0.5) * 18;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      const dark = darkRef.current;

      mx += (tmx - mx) * 0.04;
      my += (tmy - my) * 0.04;

      ctx.clearRect(0, 0, w, h);

      // Gentle ambient directional light washes (very subtle, cohesive palette)
      const orbs = dark
        ? [
            { x: 0.16 + Math.sin(t * 0.12) * 0.04, y: 0.20 + Math.cos(t * 0.10) * 0.04, r: 0.44, c: "rgba(143,168,142,0.085)" },
            { x: 0.84 - Math.cos(t * 0.11) * 0.04, y: 0.26 + Math.sin(t * 0.09) * 0.04, r: 0.42, c: "rgba(201,173,130,0.075)" },
            { x: 0.52 + Math.sin(t * 0.09) * 0.03, y: 0.86, r: 0.36, c: "rgba(184,134,99,0.055)" },
          ]
        : [
            { x: 0.16 + Math.sin(t * 0.12) * 0.04, y: 0.18 + Math.cos(t * 0.10) * 0.03, r: 0.42, c: "rgba(232,208,208,0.28)" },
            { x: 0.84 - Math.cos(t * 0.11) * 0.04, y: 0.26 + Math.sin(t * 0.09) * 0.03, r: 0.40, c: "rgba(216,226,214,0.26)" },
            { x: 0.52 + Math.sin(t * 0.09) * 0.03, y: 0.84, r: 0.38, c: "rgba(232,218,195,0.22)" },
          ];

      for (const o of orbs) {
        const ox = w * o.x - mx * 0.28;
        const oy = h * o.y - my * 0.22;
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(w, h) * o.r);
        grad.addColorStop(0, o.c);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Soft suspended warm dust motes
      const pal = dark ? darkPalette : lightPalette;
      for (const m of motes) {
        if (!reduceMotion) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
        }
        const px = m.x * w - mx * m.z;
        const py = ((m.y * h - scrollY * 0.05 * m.z) % h + h) % h - my * m.z * 0.6;
        const pulse = reduceMotion ? 0.45 : 0.26 + 0.30 * (0.5 + 0.5 * Math.sin(t * 1.1 + m.phase));
        const alpha = dark ? pulse * 0.48 : pulse * 0.38;

        ctx.fillStyle = `rgba(${pal[m.idx]},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r * m.z, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="prismatic-canvas ambient-light-canvas"
    />
  );
}
