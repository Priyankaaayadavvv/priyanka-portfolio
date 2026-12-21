"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useTheme } from "@/hooks/useTheme";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const OCTA_VERTS: Vec3[] = [
  { x: 0, y: -1.35, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: -1 },
  { x: 0, y: 1.35, z: 0 },
];

const OCTA_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

function project3D(v: Vec3, ax: number, ay: number, cx: number, cy: number, scale: number) {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = v.x * cosY - v.z * sinY;
  const z1 = v.x * sinY + v.z * cosY;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = v.y * cosX - z1 * sinX;
  const z2 = v.y * sinX + z1 * cosX;

  const persp = 4.4 / (4.4 + z2);
  return { x: cx + x1 * scale * persp, y: cy + y2 * scale * persp, z: z2, p: persp };
}

/**
 * Draw a delicate rotating 3D crystalline star-flower (inner + outer glass petals + luminous core).
 */
function drawStarFlower3D(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  ax: number,
  ay: number,
  spin: number,
  dark: boolean
) {
  const rings = [
    { count: 8, len: 1.0, wid: 0.28, lift: 0.18, phase: spin, fill: dark ? "rgba(56, 189, 248, 0.11)" : "rgba(2, 132, 199, 0.08)", stroke: dark ? "rgba(103, 232, 249, 0.42)" : "rgba(2, 132, 199, 0.30)" },
    { count: 6, len: 0.72, wid: 0.24, lift: -0.22, phase: -spin * 0.7 + 0.52, fill: dark ? "rgba(168, 85, 247, 0.12)" : "rgba(124, 58, 237, 0.08)", stroke: dark ? "rgba(244, 114, 182, 0.38)" : "rgba(192, 132, 252, 0.32)" },
  ];

  // Outer faint orbital halo
  ctx.save();
  ctx.strokeStyle = dark ? "rgba(139, 92, 246, 0.22)" : "rgba(124, 58, 237, 0.14)";
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.ellipse(cx, cy, radius * 1.48, radius * 0.56, Math.sin(spin * 0.35) * 0.3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  for (const ring of rings) {
    for (let i = 0; i < ring.count; i++) {
      const ang = ring.phase + (i / ring.count) * Math.PI * 2;
      const tip: Vec3 = {
        x: Math.cos(ang) * ring.len,
        y: Math.sin(ang) * ring.len,
        z: ring.lift,
      };
      const left: Vec3 = {
        x: Math.cos(ang - ring.wid) * ring.len * 0.46,
        y: Math.sin(ang - ring.wid) * ring.len * 0.46,
        z: -ring.lift * 0.6,
      };
      const right: Vec3 = {
        x: Math.cos(ang + ring.wid) * ring.len * 0.46,
        y: Math.sin(ang + ring.wid) * ring.len * 0.46,
        z: -ring.lift * 0.6,
      };
      const base: Vec3 = { x: 0, y: 0, z: 0 };

      const pBase = project3D(base, ax, ay, cx, cy, radius);
      const pLeft = project3D(left, ax, ay, cx, cy, radius);
      const pTip = project3D(tip, ax, ay, cx, cy, radius);
      const pRight = project3D(right, ax, ay, cx, cy, radius);

      ctx.beginPath();
      ctx.moveTo(pBase.x, pBase.y);
      ctx.lineTo(pLeft.x, pLeft.y);
      ctx.lineTo(pTip.x, pTip.y);
      ctx.lineTo(pRight.x, pRight.y);
      ctx.closePath();

      ctx.fillStyle = ring.fill;
      ctx.fill();
      ctx.strokeStyle = ring.stroke;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Delicate mid-rib vein line for crystalline reflection
      ctx.beginPath();
      ctx.moveTo(pBase.x, pBase.y);
      ctx.lineTo(pTip.x, pTip.y);
      ctx.strokeStyle = dark ? "rgba(255, 255, 255, 0.14)" : "rgba(255, 255, 255, 0.5)";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
  }

  // Luminous crystal core
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.34);
  if (dark) {
    core.addColorStop(0, "rgba(240, 249, 255, 0.85)");
    core.addColorStop(0.32, "rgba(34, 211, 238, 0.45)");
    core.addColorStop(0.68, "rgba(232, 121, 249, 0.16)");
    core.addColorStop(1, "rgba(8, 10, 20, 0)");
  } else {
    core.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    core.addColorStop(0.4, "rgba(56, 189, 248, 0.32)");
    core.addColorStop(1, "rgba(243, 245, 250, 0)");
  }
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.34, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draw a delicate 4-point sparkle star.
 */
function drawSparkleStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + r * 0.14, y - r * 0.14, x + r, y);
  ctx.quadraticCurveTo(x + r * 0.14, y + r * 0.14, x, y + r);
  ctx.quadraticCurveTo(x - r * 0.14, y + r * 0.14, x - r, y);
  ctx.quadraticCurveTo(x - r * 0.14, y - r * 0.14, x, y - r);
  ctx.closePath();
  ctx.fill();
}

/**
 * Unique 3D Galaxy-Inspired Atmosphere Canvas:
 * - Soft drifting deep-space nebula clouds (cyan, electric blue, violet, subtle pink)
 * - Multi-depth twinkling starfield + delicate 4-point sparkle stars
 * - Curved orbital particle streams gliding along tilted elliptical paths
 * - Delicate rotating 3D crystalline star-flower & glass octahedron responding to mouse & scroll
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
    const starCount = isMobile ? 54 : 112;

    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.25 + Math.random() * 1.15,
      r: 0.7 + Math.random() * 1.85,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00022,
      hue: i % 7 === 0 ? "pink" : i % 3 === 0 ? "cyan" : i % 2 === 0 ? "blue" : "violet",
      phase: Math.random() * Math.PI * 2,
      sparkle: i % 11 === 0,
    }));

    const orbitStreams = isMobile
      ? [{ cx: 0.72, cy: 0.32, rx: 140, ry: 52, tilt: -0.28, speed: 0.36, dots: 3 }]
      : [
          { cx: 0.14, cy: 0.28, rx: 195, ry: 66, tilt: -0.34, speed: 0.28, dots: 4 },
          { cx: 0.86, cy: 0.72, rx: 220, ry: 74, tilt: 0.28, speed: -0.24, dots: 4 },
          { cx: 0.52, cy: 0.16, rx: 290, ry: 82, tilt: -0.14, speed: 0.16, dots: 3 },
        ];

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
      targetMx = (e.clientX / Math.max(1, width) - 0.5) * 44;
      targetMy = (e.clientY / Math.max(1, height) - 0.5) * 32;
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

      mx += (targetMx - mx) * 0.055;
      my += (targetMy - my) * 0.055;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle deep-space galaxy nebula clouds (cyan, electric blue, violet, soft pink)
      const nebulae = dark
        ? [
            { x: 0.16 + 0.08 * Math.sin(t * 0.15), y: 0.22 + 0.06 * Math.cos(t * 0.13), r: 0.44, c0: "rgba(34,211,238,0.11)", c1: "rgba(56,189,248,0.04)" },
            { x: 0.84 - 0.08 * Math.cos(t * 0.14), y: 0.30 + 0.08 * Math.sin(t * 0.11), r: 0.46, c0: "rgba(139,92,246,0.13)", c1: "rgba(99,102,241,0.04)" },
            { x: 0.60 + 0.07 * Math.sin(t * 0.12), y: 0.80 - 0.06 * Math.cos(t * 0.14), r: 0.40, c0: "rgba(236,72,153,0.08)", c1: "rgba(168,85,247,0.03)" },
          ]
        : [
            { x: 0.16 + 0.06 * Math.sin(t * 0.15), y: 0.22, r: 0.42, c0: "rgba(2,132,199,0.09)", c1: "rgba(56,189,248,0.02)" },
            { x: 0.84, y: 0.30, r: 0.44, c0: "rgba(124,58,237,0.08)", c1: "rgba(167,139,250,0.02)" },
            { x: 0.56, y: 0.82, r: 0.38, c0: "rgba(236,72,153,0.05)", c1: "rgba(244,114,182,0.01)" },
          ];

      for (const n of nebulae) {
        const nx = width * n.x - mx * 0.28;
        const ny = height * n.y - my * 0.22;
        const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, Math.max(width, height) * n.r);
        grad.addColorStop(0, n.c0);
        grad.addColorStop(0.5, n.c1);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Curved orbital particle paths & travelling luminous motes
      for (const orb of orbitStreams) {
        const ocx = width * orb.cx - mx * 0.4;
        const ocy = height * orb.cy - my * 0.3 + Math.sin(t * 0.32 + orb.tilt * 4) * 12;

        ctx.save();
        ctx.translate(ocx, ocy);
        ctx.rotate(orb.tilt);

        ctx.strokeStyle = dark ? "rgba(125, 211, 252, 0.14)" : "rgba(2, 132, 199, 0.12)";
        ctx.lineWidth = 0.85;
        ctx.setLineDash([4, 9]);
        ctx.beginPath();
        ctx.ellipse(0, 0, orb.rx, orb.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        for (let d = 0; d < orb.dots; d++) {
          const theta = (reduceMotion ? 0.6 : t * orb.speed) + (d / orb.dots) * Math.PI * 2;
          const dx = Math.cos(theta) * orb.rx;
          const dy = Math.sin(theta) * orb.ry;

          // Subtle curved comet tail along ellipse
          const tail = theta - (orb.speed >= 0 ? 0.24 : -0.24);
          const tx = Math.cos(tail) * orb.rx;
          const ty = Math.sin(tail) * orb.ry;
          const tailGrad = ctx.createLinearGradient(dx, dy, tx, ty);
          const col = d % 3 === 0
            ? (dark ? "34,211,238" : "2,132,199")
            : d % 3 === 1
              ? (dark ? "168,85,247" : "124,58,237")
              : (dark ? "244,114,182" : "219,39,119");
          tailGrad.addColorStop(0, `rgba(${col},${dark ? 0.78 : 0.45})`);
          tailGrad.addColorStop(1, `rgba(${col},0)`);
          ctx.strokeStyle = tailGrad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(dx, dy);
          ctx.stroke();

          ctx.fillStyle = `rgba(${col},${dark ? 0.92 : 0.65})`;
          ctx.beginPath();
          ctx.arc(dx, dy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Delicate rotating 3D Crystalline Star-Flower (top-right depth & bottom-left mirror on desktop)
      const scrollRot = scrollY * 0.0008;
      if (!isMobile) {
        drawStarFlower3D(
          ctx,
          width * 0.11 - mx * 0.55,
          height * 0.34 - my * 0.45 + Math.sin(t * 0.55) * 14,
          44,
          0.52 + Math.sin(t * 0.22) * 0.16 + scrollRot * 0.4,
          t * 0.22 + mx * 0.006,
          t * 0.26,
          dark
        );

        // Secondary delicate 3D glass octahedron (lower right)
        const ox = width * 0.89 - mx * 0.62;
        const oy = height * 0.76 - my * 0.48 + Math.cos(t * 0.62) * 12;
        const proj = OCTA_VERTS.map((v) =>
          project3D(v, t * 0.24 + scrollRot, t * -0.3 + mx * 0.005, ox, oy, 36)
        );
        ctx.strokeStyle = dark ? "rgba(244, 114, 182, 0.26)" : "rgba(192, 132, 252, 0.24)";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        for (const [a, b] of OCTA_EDGES) {
          ctx.moveTo(proj[a].x, proj[a].y);
          ctx.lineTo(proj[b].x, proj[b].y);
        }
        ctx.stroke();
        for (const pt of proj) {
          ctx.fillStyle = dark ? "rgba(125, 211, 252, 0.65)" : "rgba(2, 132, 199, 0.48)";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        drawStarFlower3D(
          ctx,
          width * 0.86,
          height * 0.16 + Math.sin(t * 0.5) * 8,
          28,
          0.55,
          t * 0.2,
          t * 0.22,
          dark
        );
      }

      // 4. Multi-depth twinkling stars & delicate 4-point sparkle stars
      for (const s of stars) {
        if (!reduceMotion) {
          s.x = (s.x + s.vx + 1) % 1;
          s.y = (s.y + s.vy + 1) % 1;
        }
        const twinkle = 0.36 + 0.64 * Math.sin(t * 1.9 + s.phase);
        const scrollShift = ((scrollY * s.z * 0.065) % Math.max(1, height)) / Math.max(1, height);
        const sx = s.x * width - mx * s.z;
        const sy = ((s.y - scrollShift + 1) % 1) * height - my * s.z;

        const alpha = (dark ? 0.78 : 0.44) * twinkle * Math.min(1, s.z);
        const rgb =
          s.hue === "pink"
            ? (dark ? "244,114,182" : "219,39,119")
            : s.hue === "cyan"
              ? (dark ? "34,211,238" : "2,132,199")
              : s.hue === "blue"
                ? (dark ? "96,165,250" : "37,99,235")
                : (dark ? "167,139,250" : "124,58,237");

        if (s.sparkle) {
          drawSparkleStar(ctx, sx, sy, s.r * 3.1, `rgba(${rgb},${alpha})`);
        } else {
          ctx.fillStyle = `rgba(${rgb},${alpha})`;
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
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
