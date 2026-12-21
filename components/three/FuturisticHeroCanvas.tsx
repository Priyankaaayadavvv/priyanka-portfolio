"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useTheme } from "@/hooks/useTheme";

const VERT = `
  attribute vec2 a_pos;
  void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

// Real-time raymarched 3D PBR metallic chrome + refractive neon violet / cyan / coral sculpture
// Independent orbiting spheres, counter-rotating chrome rings, click-to-morph pulse.
const FRAG = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_pulse;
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

  float sdOctahedron(vec3 p, float s) {
    p = abs(p);
    return (p.x + p.y + p.z - s) * 0.57735027;
  }

  // Returns vec2(dist, matId)
  // matId: 0 = liquid chrome core, 1 = cyan chrome ring, 2 = violet ring, 3 = coral crystal satellite
  vec2 map(vec3 p) {
    float t = u_time;
    vec3 mp = p;
    mp.yz *= rot(u_mouse.y * 0.65 + sin(t * 0.45) * 0.16);
    mp.xz *= rot(u_mouse.x * 0.8 + t * 0.32);

    // Morphing liquid-chrome central sphere with click pulse ripple
    float ripple = sin(length(mp) * 8.0 - t * 6.0) * u_pulse * 0.09;
    float blob = sin(mp.x * 3.4 + t * 1.1) * sin(mp.y * 3.1 - t * 0.9) * sin(mp.z * 3.2 + t * 0.7);
    float core = length(mp) - (0.86 + blob * 0.09 + ripple);

    // Liquid orbital lobe fused to core
    vec3 lp = vec3(cos(t * 0.95) * 0.95, sin(t * 0.8) * 0.62, sin(t * 0.95) * 0.82);
    float lobe = length(mp - lp) - 0.28;
    vec2 res = vec2(smin(core, lobe, 0.38), 0.0);

    // Outer primary tilted chrome/cyan torus ring
    vec3 r1p = mp;
    r1p.xy *= rot(0.55 + t * 0.22);
    r1p.yz *= rot(0.42 + sin(t * 0.4) * 0.2);
    float r1 = sdTorus(r1p, vec2(1.48 + u_pulse * 0.18, 0.082));
    if (r1 < res.x) res = vec2(r1, 1.0);

    // Secondary counter-rotating violet ring
    vec3 r2p = mp;
    r2p.xz *= rot(-0.7 - t * 0.34);
    r2p.xy *= rot(-0.92);
    float r2 = sdTorus(r2p, vec2(1.24 + u_pulse * 0.1, 0.052));
    if (r2 < res.x) res = vec2(r2, 2.0);

    // Orbiting vivid coral faceted crystal satellite
    vec3 c1p = mp - vec3(cos(t * 0.72 + 0.5) * 1.72, sin(t * 0.6) * 0.78, sin(t * 0.72 + 0.5) * 1.38);
    c1p.xy *= rot(t * 1.1);
    c1p.yz *= rot(t * 0.8);
    float c1 = sdOctahedron(c1p, 0.28 + u_pulse * 0.08);
    if (c1 < res.x) res = vec2(c1, 3.0);

    // Floating metallic sphere satellite
    vec3 s2p = mp - vec3(-cos(t * 0.58 + 2.1) * 1.62, cos(t * 0.75) * 0.96, sin(t * 0.58 + 2.1) * 1.05);
    float s2 = length(s2p) - 0.17;
    if (s2 < res.x) res = vec2(s2, 1.0);

    // Small glowing violet satellite
    vec3 s3p = mp - vec3(sin(t * 0.85 + 4.0) * 1.25, -1.18 + sin(t * 1.2) * 0.16, cos(t * 0.85 + 4.0) * 1.22);
    float s3 = length(s3p) - 0.14;
    if (s3 < res.x) res = vec2(s3, 2.0);

    return res;
  }

  vec3 getNormal(vec3 p) {
    vec2 e = vec2(0.002, 0.0);
    return normalize(vec3(
      map(p + e.xyy).x - map(p - e.xyy).x,
      map(p + e.yxy).x - map(p - e.yxy).x,
      map(p + e.yyx).x - map(p - e.yyx).x
    ));
  }

  vec3 envMap(vec3 r) {
    vec3 cyan = vec3(0.133, 0.827, 0.933);   // #22D3EE
    vec3 violet = vec3(0.659, 0.333, 0.969); // #A855F7
    vec3 coral = vec3(1.000, 0.420, 0.290);  // #FF6B4A
    vec3 dark = mix(vec3(0.84, 0.89, 0.96), vec3(0.04, 0.05, 0.11), u_dark);

    float band = smoothstep(-0.2, 0.8, r.y);
    vec3 col = mix(dark, violet, smoothstep(-0.7, 0.3, r.x) * 0.72);
    col = mix(col, cyan, smoothstep(-0.2, 0.9, r.y) * 0.65);
    col += coral * pow(max(dot(r, normalize(vec3(-0.7, -0.5, 0.6))), 0.0), 5.0) * 0.9;
    col += vec3(1.0) * pow(max(dot(r, normalize(vec3(0.6, 0.8, 0.5))), 0.0), 16.0) * 1.1;
    col += band * 0.12;
    return col;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
    float edgeFade = smoothstep(0.50, 0.34, length(uv));
    if (edgeFade <= 0.001) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec3 ro = vec3(0.0, 0.04, 5.25);
    vec3 rd = normalize(vec3(uv * 1.12, -1.55));

    float dist = 0.0;
    float matId = -1.0;
    vec3 p;
    float minGlow = 999.0;

    for (int i = 0; i < 84; i++) {
      p = ro + rd * dist;
      vec2 hit = map(p);
      minGlow = min(minGlow, hit.x);
      if (hit.x < 0.002) {
        matId = hit.y;
        break;
      }
      if (dist > 10.0) break;
      dist += hit.x * 0.68;
    }

    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 violet = vec3(0.659, 0.333, 0.969);
    vec3 coral = vec3(1.000, 0.420, 0.290);

    if (matId < 0.0) {
      float halo = exp(-minGlow * 4.8) * (u_dark > 0.5 ? 0.48 : 0.22) * edgeFade;
      vec3 hCol = mix(violet, cyan, 0.5 + 0.5 * sin(uv.y * 3.0 + u_time * 0.5));
      gl_FragColor = vec4(hCol, clamp(halo, 0.0, 0.62));
      return;
    }

    vec3 n = getNormal(p);
    vec3 v = -rd;
    vec3 r = reflect(rd, n);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);

    vec3 l1 = normalize(vec3(2.8, 3.0, 3.2));
    vec3 l2 = normalize(vec3(-2.6, 1.0, 2.2));
    vec3 l3 = normalize(vec3(0.6, -2.8, 1.8));

    vec3 h1 = normalize(l1 + v);
    vec3 h2 = normalize(l2 + v);
    float spec1 = pow(max(dot(n, h1), 0.0), 72.0);
    float spec2 = pow(max(dot(n, h2), 0.0), 36.0);

    vec3 refl = envMap(r);
    vec3 baseCol = refl;

    if (matId < 0.5) {
      // Liquid chrome sphere with cyan/violet/coral iridescence
      vec3 chromeBase = mix(vec3(0.86, 0.90, 0.96), vec3(0.16, 0.19, 0.31), u_dark);
      baseCol = mix(chromeBase, refl, 0.78);
      baseCol += cyan * fresnel * 0.85;
      baseCol += violet * max(dot(n, l2), 0.0) * 0.42;
      baseCol += coral * max(dot(n, l3), 0.0) * 0.36;
    } else if (matId < 1.5) {
      // Neon Cyan metallic ring
      baseCol = mix(cyan * 0.65, refl, 0.62) + cyan * fresnel * 0.9;
    } else if (matId < 2.5) {
      // Electric Violet ring
      baseCol = mix(violet * 0.72, refl, 0.58) + violet * fresnel * 0.9;
    } else {
      // Vivid Coral faceted crystal
      baseCol = mix(coral * 0.82, vec3(1.0, 0.88, 0.82), fresnel * 0.55) + coral * 0.35;
    }

    baseCol += vec3(1.0) * spec1 * 1.15;
    baseCol += cyan * spec2 * 0.45;
    baseCol += vec3(0.2, 0.9, 1.0) * u_pulse * 0.28;

    gl_FragColor = vec4(baseCol, 1.0);
  }
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

/**
 * Unobstructed real-time WebGL/GLSL raymarched 3D metallic chrome & neon centerpiece.
 * Reacts to mouse orbit, self-rotates with independent satellite speeds, and triggers
 * a visible liquid pulse morph when clicked!
 */
export function FuturisticHeroCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const { isDark } = useTheme();
  const [fallback, setFallback] = useState(false);

  const stateRef = useRef({ mx: 0, my: 0, tmx: 0, tmy: 0, pulse: 0 });
  const darkRef = useRef(isDark);
  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) {
      queueMicrotask(() => setFallback(true));
      return;
    }
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      queueMicrotask(() => setFallback(true));
      return;
    }
    const prog = gl.createProgram();
    if (!prog) {
      queueMicrotask(() => setFallback(true));
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      queueMicrotask(() => setFallback(true));
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uPulse = gl.getUniformLocation(prog, "u_pulse");
    const uDark = gl.getUniformLocation(prog, "u_dark");

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      stateRef.current.tmx = (e.clientX / window.innerWidth) * 2 - 1;
      stateRef.current.tmy = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      const st = stateRef.current;
      st.mx += (st.tmx - st.mx) * 0.06;
      st.my += (st.tmy - st.my) * 0.06;
      st.pulse *= 0.92;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduceMotion ? 1.5 : (now - t0) / 1000);
      gl.uniform2f(uMouse, st.mx, st.my);
      gl.uniform1f(uPulse, st.pulse);
      gl.uniform1f(uDark, darkRef.current ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reduceMotion]);

  if (fallback) {
    return (
      <div className={`hero-3d-fallback ${className ?? ""}`} aria-hidden="true">
        <div className="hf-ring r1" />
        <div className="hf-ring r2" />
        <div className="hf-core" />
        <div className="hf-sat s1" />
      </div>
    );
  }

  return (
    <div
      className={`hero-webgl-stage ${className ?? ""}`}
      onClick={() => {
        stateRef.current.pulse = 1.0;
      }}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D chrome sculpture — click to trigger energy pulse"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          stateRef.current.pulse = 1.0;
        }
      }}
    >
      <div className="hero-webgl-ambient" aria-hidden="true" />
      <canvas ref={canvasRef} className="hero-webgl-canvas" />
      <span className="hero-webgl-hint" aria-hidden="true">
        Click sculpture to pulse
      </span>
    </div>
  );
}
