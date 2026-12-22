"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useTheme } from "@/hooks/useTheme";

/**
 * Theme-aware editorial atmosphere canvas:
 * - Light mode (default): soft blush, lavender, champagne, and peach watercolor washes with gentle motes.
 * - Dark mode (Midnight Forest): calm deep forest sage, olive, and antique champagne ambient washes with warm ivory motes.
 */
export function AtmosphereCanvas() {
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

    let width = 0;
    let height = 0;
    let targetMx = 0;
    let targetMy = 0;
    let mx = 0;
    let my = 0;
    let scrollY = window.scrollY;

    const isMobile = window.innerWidth < 768;
    const moteCount = isMobile ? 14 : 26;

    const motes = Array.from({ length: moteCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.25 + Math.random() * 0.85,
      r: 1.3 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.00008,
      vy: -0.00003 - Math.random() * 0.00007,
      tone: i % 4 === 0 ? "a" : i % 4 === 1 ? "b" : i % 4 === 2 ? "c" : "d",
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      targetMx = (e.clientX / Math.max(1, width) - 0.5) * 24;
      targetMy = (e.clientY / Math.max(1, height) - 0.5) * 20;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    const t0 = performance.now();

    const render = (now: number) => {
      const t = (now - t0) / 1000;
      const dark = darkRef.current;

      mx += (targetMx - mx) * 0.04;
      my += (targetMy - my) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const washes = dark
        ? [
            { x: 0.14 + 0.03 * Math.sin(t * 0.12), y: 0.18 + 0.03 * Math.cos(t * 0.10), r: 0.48, c0: "rgba(166,182,155,0.065)", c1: "rgba(166,182,155,0.015)" },
            { x: 0.85 - 0.04 * Math.cos(t * 0.10), y: 0.28 + 0.04 * Math.sin(t * 0.09), r: 0.46, c0: "rgba(205,187,145,0.055)", c1: "rgba(205,187,145,0.01)" },
            { x: 0.52 + 0.03 * Math.sin(t * 0.09), y: 0.84 - 0.03 * Math.cos(t * 0.11), r: 0.44, c0: "rgba(156,155,112,0.055)", c1: "rgba(156,155,112,0.01)" },
          ]
        : [
            { x: 0.14 + 0.04 * Math.sin(t * 0.14), y: 0.18 + 0.04 * Math.cos(t * 0.12), r: 0.46, c0: "rgba(244,207,216,0.34)", c1: "rgba(244,207,216,0.08)" },
            { x: 0.86 - 0.04 * Math.cos(t * 0.12), y: 0.26 + 0.04 * Math.sin(t * 0.10), r: 0.46, c0: "rgba(228,216,242,0.28)", c1: "rgba(228,216,242,0.06)" },
            { x: 0.55 + 0.05 * Math.sin(t * 0.09), y: 0.80 - 0.04 * Math.cos(t * 0.11), r: 0.42, c0: "rgba(246,219,202,0.28)", c1: "rgba(246,219,202,0.05)" },
          ];

      for (const w of washes) {
        const nx = width * w.x - mx * 0.22;
        const ny = height * w.y - my * 0.18;
        const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, Math.max(width, height) * w.r);
        grad.addColorStop(0, w.c0);
        grad.addColorStop(0.55, w.c1);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (const m of motes) {
        if (!reduceMotion) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
        }
        const breath = 0.45 + 0.55 * Math.sin(t * 1.1 + m.phase);
        const scrollShift = ((scrollY * m.z * 0.04) % Math.max(1, height)) / Math.max(1, height);
        const sx = m.x * width - mx * m.z;
        const sy = ((m.y - scrollShift + 1) % 1) * height - my * m.z;
        const alpha = (dark ? 0.22 : 0.40) * breath * Math.min(1, m.z);

        const rgb = dark
          ? m.tone === "a"
            ? "166,182,155"   // muted sage
            : m.tone === "b"
              ? "205,187,145" // antique champagne
              : m.tone === "c"
                ? "156,155,112" // warm olive
                : "244,239,229" // warm ivory
          : m.tone === "a"
            ? "212,140,158"   // blush rose
            : m.tone === "b"
              ? "164,142,192" // muted lavender
              : m.tone === "c"
                ? "212,158,132" // soft peach
                : "134,168,146"; // subtle sage

        ctx.fillStyle = `rgba(${rgb},${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden="true" />;
}
