"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useTheme } from "@/hooks/useTheme";

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Real-time SDF raymarched iridescent glass sculpture:
// Smooth-blended organic glass sphere + orbiting tilted torus + floating crystal satellites
// with thin-film Fresnel pastel reflections (Lavender, Powder Blue, Mint, Peach, Butter, Pink).
const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_dark;

  mat2 rot(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdTorus(vec3 p, vec2 t) {
    vec2 q = vec2(length(p.xz) - t.x, p.y);
    return length(q) - t.y;
  }

  float map(vec3 p) {
    float t = u_time * 0.55;
    vec3 mp = p;
    mp.yz *= rot(u_mouse.y * 0.55 + sin(t * 0.5) * 0.14);
    mp.xz *= rot(u_mouse.x * 0.65 + t * 0.28);

    // Morphing organic glass core sphere
    float wave = sin(mp.x * 3.1 + t) * sin(mp.y * 2.9 - t * 0.8) * sin(mp.z * 3.0 + t * 0.6);
    float core = length(mp) - (0.86 + wave * 0.06);

    // Orbiting tilted torus sculpture
    vec3 tp = mp;
    tp.xy *= rot(0.62 + sin(t * 0.35) * 0.12);
    tp.yz *= rot(0.45 + t * 0.2);
    float ring = sdTorus(tp, vec2(1.38, 0.145));

    // Secondary delicate ring
    vec3 tp2 = mp;
    tp2.xz *= rot(-0.55 - t * 0.18);
    tp2.xy *= rot(-0.88);
    float ring2 = sdTorus(tp2, vec2(1.16, 0.065));

    // Floating glass bubble satellites
    vec3 b1 = vec3(cos(t * 0.9) * 1.62, sin(t * 0.7) * 0.68, sin(t * 0.9) * 1.15);
    vec3 b2 = vec3(-cos(t * 0.65 + 1.2) * 1.48, cos(t * 0.8) * 0.92, sin(t * 0.65 + 1.2) * 0.85);
    vec3 b3 = vec3(sin(t * 0.5 + 2.4) * 0.95, -1.25 + sin(t) * 0.18, cos(t * 0.5 + 2.4) * 1.15);

    float bubbles = min(
      length(mp - b1) - 0.24,
      min(length(mp - b2) - 0.18, length(mp - b3) - 0.14)
    );

    float body = smin(core, ring2, 0.22);
    body = min(body, ring);
    body = min(body, bubbles);
    return body;
  }

  vec3 getNormal(vec3 p) {
    vec2 e = vec2(0.0025, 0.0);
    return normalize(vec3(
      map(p + e.xyy) - map(p - e.xyy),
      map(p + e.yxy) - map(p - e.yxy),
      map(p + e.yyx) - map(p - e.yyx)
    ));
  }

  // Coordinated pastel thin-film iridescence
  vec3 iridescence(float f, vec3 n) {
    vec3 lav = vec3(0.863, 0.812, 0.984);   // #DCCFFB
    vec3 blue = vec3(0.788, 0.890, 0.969);  // #C9E3F7
    vec3 mint = vec3(0.788, 0.922, 0.867);  // #C9EBDD
    vec3 peach = vec3(1.000, 0.847, 0.780); // #FFD8C7
    vec3 butter = vec3(0.973, 0.914, 0.686);// #F8E9AF
    vec3 pink = vec3(0.961, 0.835, 0.894);  // #F5D5E4

    float phase = fract(f * 1.25 + n.y * 0.35 + n.x * 0.22 + u_time * 0.06);
    if (phase < 0.2) return mix(lav, blue, phase / 0.2);
    if (phase < 0.4) return mix(blue, mint, (phase - 0.2) / 0.2);
    if (phase < 0.6) return mix(mint, butter, (phase - 0.4) / 0.2);
    if (phase < 0.8) return mix(butter, peach, (phase - 0.6) / 0.2);
    return mix(peach, pink, (phase - 0.8) / 0.2);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
    vec3 ro = vec3(0.0, 0.08, 4.35);
    vec3 rd = normalize(vec3(uv * 1.05, -1.55));

    float dist = 0.0;
    bool hit = false;
    vec3 p;
    for (int i = 0; i < 64; i++) {
      p = ro + rd * dist;
      float d = map(p);
      if (d < 0.0025) { hit = true; break; }
      if (dist > 9.0) break;
      dist += d * 0.92;
    }

    if (!hit) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec3 n = getNormal(p);
    vec3 v = -rd;
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.4);

    // Three-point studio pastel lights
    vec3 l1 = normalize(vec3(2.4, 2.8, 3.2));
    vec3 l2 = normalize(vec3(-2.6, 1.2, 2.0));
    vec3 l3 = normalize(vec3(0.4, -2.5, 2.2));

    float diff1 = max(dot(n, l1), 0.0);
    float diff2 = max(dot(n, l2), 0.0);
    float diff3 = max(dot(n, l3), 0.0);

    vec3 h1 = normalize(l1 + v);
    vec3 h2 = normalize(l2 + v);
    float spec1 = pow(max(dot(n, h1), 0.0), 64.0);
    float spec2 = pow(max(dot(n, h2), 0.0), 32.0);

    vec3 irid = iridescence(fresnel + 0.15 * dot(n, l2), n);
    vec3 coreTint = mix(
      vec3(0.96, 0.94, 0.99),
      vec3(0.24, 0.22, 0.36),
      u_dark
    );

    // Translucent glass shading + internal pastel scatter + crisp specular highlights
    vec3 col = mix(coreTint, irid, 0.58 + fresnel * 0.38);
    col += vec3(0.98, 0.92, 1.0) * diff1 * (u_dark > 0.5 ? 0.35 : 0.28);
    col += vec3(0.79, 0.92, 0.97) * diff2 * 0.26;
    col += vec3(1.00, 0.85, 0.78) * diff3 * 0.22;
    col += vec3(1.0) * spec1 * 0.95;
    col += irid * spec2 * 0.55;
    col = mix(col, vec3(1.0, 0.98, 1.0), fresnel * 0.42);

    float alpha = clamp(0.62 + fresnel * 0.38 + spec1 * 0.25, 0.0, 0.97);
    gl_FragColor = vec4(col, alpha);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Genuine real-time raymarched WebGL iridescent glass sculpture (ZERO external dependencies).
 * Smoothly rotates on its own, reacts to pointer movement, adapts to light & dark themes,
 * and falls back gracefully to a tactile CSS 3D glass sculpture if WebGL is unavailable.
 */
export function IridescentGlassHero({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const { isDark } = useTheme();
  const [fallback, setFallback] = useState(false);

  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const isDarkRef = useRef(isDark);
  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) {
      queueMicrotask(() => setFallback(true));
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      queueMicrotask(() => setFallback(true));
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      queueMicrotask(() => setFallback(true));
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      queueMicrotask(() => setFallback(true));
      return;
    }
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const locPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uDark = gl.getUniformLocation(program, "u_dark");

    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseRef.current.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    const render = (now: number) => {
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.06;
      m.y += (m.ty - m.y) * 0.06;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduceMotion ? 1.2 : (now - start) / 1000);
      gl.uniform2f(uMouse, m.x, m.y);
      gl.uniform1f(uDark, isDarkRef.current ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reduceMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reduceMotion]);

  if (fallback) {
    return (
      <div className={`glass-sculpture-fallback ${className ?? ""}`} aria-hidden="true">
        <div className="fallback-torus" />
        <div className="fallback-sphere" />
        <div className="fallback-bubble b-1" />
        <div className="fallback-bubble b-2" />
      </div>
    );
  }

  return (
    <div className={`webgl-sculpture-wrap ${className ?? ""}`} aria-hidden="true">
      <div className="webgl-sculpture-shadow" />
      <canvas ref={canvasRef} className="webgl-sculpture-canvas" />
    </div>
  );
}
