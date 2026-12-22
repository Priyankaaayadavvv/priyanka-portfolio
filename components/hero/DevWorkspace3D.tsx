"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Terminal,
} from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SPRING_TILT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CODE_LINES = [
  { num: "01", tokens: [{ c: "kw", t: "import " }, { c: "fn", t: "{ buildExperience } " }, { c: "kw", t: "from " }, { c: "str", t: '"@/stack"' }] },
  { num: "02", tokens: [{ c: "kw", t: "const " }, { c: "id", t: "developer " }, { c: "op", t: "= {" }] },
  { num: "03", tokens: [{ c: "prop", t: "  name" }, { c: "op", t: ": " }, { c: "str", t: '"Priyanka Yadav"' }, { c: "op", t: "," }] },
  { num: "04", tokens: [{ c: "prop", t: "  role" }, { c: "op", t: ": " }, { c: "str", t: '"B.Tech CSE · Full-Stack"' }, { c: "op", t: "," }] },
  { num: "05", tokens: [{ c: "prop", t: "  stack" }, { c: "op", t: ": [" }, { c: "str", t: '"React"' }, { c: "op", t: ", " }, { c: "str", t: '"Next.js"' }, { c: "op", t: ", " }, { c: "str", t: '"Node.js"' }, { c: "op", t: "]," }] },
  { num: "06", tokens: [{ c: "prop", t: "  db" }, { c: "op", t: ": " }, { c: "str", t: '"Supabase · SQL"' }, { c: "op", t: "," }] },
  { num: "07", tokens: [{ c: "prop", t: "  focus" }, { c: "op", t: ": " }, { c: "str", t: '"Clean, practical software"' }] },
  { num: "08", tokens: [{ c: "op", t: "};" }] },
];

/**
 * Animated Holographic 3D Software Development Workspace for the Hero.
 * Features continuous living 3D camera sway, tilted orbital rings, scanning
 * glass light sweep, animated UI→API→DB data packets, floating 3D cube,
 * terminal status window, and strong mouse-tracked parallax depth.
 */
export function DevWorkspace3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [activeLayer, setActiveLayer] = useState<"editor" | "arch" | "terminal">("editor");

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING_TILT);
  const sy = useSpring(py, SPRING_TILT);

  const rotateX = useTransform(sy, [0, 1], [16, -14]);
  const rotateY = useTransform(sx, [0, 1], [-20, 16]);
  const backPlaneX = useTransform(sx, [0, 1], [14, -14]);
  const backPlaneY = useTransform(sy, [0, 1], [10, -10]);

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !stageRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    py.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="dev-ws-stage"
      aria-label="Interactive holographic software development workspace"
    >
      {/* Volumetric Backlight Glow */}
      <div className={cn("dev-ws-glow", !reduceMotion && "is-breathing")} aria-hidden="true" />

      {/* Tilted 3D Holographic Orbital Rings */}
      <div className="dev-holo-rings" aria-hidden="true">
        <span className={cn("dev-holo-ring r-one", !reduceMotion && "is-orbit")} />
        <span className={cn("dev-holo-ring r-two", !reduceMotion && "is-orbit-rev")} />
        <span className={cn("dev-holo-ring r-three", !reduceMotion && "is-orbit-slow")} />
      </div>

      {/* Continuous Living 3D Camera Sway + Mouse Parallax */}
      <motion.div
        className="dev-ws-camera"
        animate={
          reduceMotion
            ? undefined
            : {
                rotateY: [-2, 2, -2],
                rotateX: [1.5, -1.5, 1.5],
                y: [0, -6, 0],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div
          className="dev-ws-rig"
          style={
            reduceMotion
              ? undefined
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
        >
          {/* Layered Floating Backdrop Planes for Genuine 3D Depth */}
          {!reduceMotion && (
            <>
              <motion.div
                className="dev-depth-plane plane-back-a"
                aria-hidden="true"
                style={{ x: backPlaneX, y: backPlaneY, transform: "translateZ(-52px) rotate(-6deg)" }}
              />
              <motion.div
                className="dev-depth-plane plane-back-b"
                aria-hidden="true"
                style={{ x: backPlaneY, y: backPlaneX, transform: "translateZ(-28px) rotate(8deg)" }}
              />
            </>
          )}

          {/* Floating 3D Translucent Glass Cube (upper right) */}
          <div className={cn("dev-mini-cube-wrap", !reduceMotion && "is-spinning")} aria-hidden="true">
            <div className="dev-mini-cube">
              <i className="f-front" />
              <i className="f-back" />
              <i className="f-right" />
              <i className="f-left" />
              <i className="f-top" />
              <i className="f-bottom" />
            </div>
          </div>

          {/* Main Floating Glass Code Editor Window */}
          <motion.div
            className={cn("dev-panel dev-editor-panel", activeLayer === "editor" && "is-front")}
            onClick={() => setActiveLayer("editor")}
            whileHover={reduceMotion ? undefined : { y: -6, scale: 1.02 }}
            style={reduceMotion ? undefined : { transform: "translateZ(26px)" }}
          >
            {/* Animated Holographic Scan Sweep */}
            {!reduceMotion && <span className="dev-scan-beam" aria-hidden="true" />}

            <div className="dev-panel-bar">
              <div className="dev-dots" aria-hidden="true">
                <i className="r" />
                <i className="y" />
                <i className="g" />
              </div>
              <span className="dev-file-tab">developer.ts</span>
              <span className="dev-lang-chip">TS</span>
            </div>

            <div className="dev-code-body" aria-hidden="true">
              {CODE_LINES.map((line, i) => (
                <motion.div
                  key={line.num}
                  className="dev-code-line"
                  initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.42, delay: 0.16 + i * 0.06 }}
                >
                  <span className="dev-ln">{line.num}</span>
                  <span className="dev-code-text">
                    {line.tokens.map((tok, ti) => (
                      <span key={ti} className={`tok-${tok.c}`}>{tok.t}</span>
                    ))}
                  </span>
                </motion.div>
              ))}
              <div className="dev-code-line">
                <span className="dev-ln">09</span>
                <span className="dev-cursor-blink" />
              </div>
            </div>
          </motion.div>

          {/* Floating System Architecture Diagram Panel with Live Data Pulses */}
          <motion.div
            className={cn("dev-panel dev-arch-panel", activeLayer === "arch" && "is-front")}
            onClick={() => setActiveLayer("arch")}
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            style={reduceMotion ? undefined : { transform: "translateZ(72px)" }}
          >
            <div className="dev-mini-head">
              <Layers size={12} aria-hidden="true" />
              <span>Full-Stack Flow</span>
            </div>
            <div className="dev-arch-flow" aria-hidden="true">
              <span className="arch-node is-ui">UI</span>
              <span className="arch-wire">
                {!reduceMotion && <i className="arch-pulse p1" />}
              </span>
              <span className="arch-node is-api">API</span>
              <span className="arch-wire">
                {!reduceMotion && <i className="arch-pulse p2" />}
              </span>
              <span className="arch-node is-db">DB</span>
            </div>
            <div className="dev-arch-tags">
              <span>React</span>
              <span>REST</span>
              <span>Supabase</span>
            </div>
          </motion.div>

          {/* Floating Terminal Status Panel */}
          <motion.div
            className={cn("dev-panel dev-terminal-panel", activeLayer === "terminal" && "is-front")}
            onClick={() => setActiveLayer("terminal")}
            animate={reduceMotion ? undefined : { y: [0, 9, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            style={reduceMotion ? undefined : { transform: "translateZ(88px)" }}
          >
            <div className="dev-mini-head">
              <Terminal size={12} aria-hidden="true" />
              <span>Build Console</span>
            </div>
            <div className="dev-term-line">
              <span className="term-prompt">$</span> next build
            </div>
            <div className="dev-term-ok">
              <CheckCircle2 size={12} aria-hidden="true" />
              <span>Compiled · 0 errors</span>
            </div>
          </motion.div>

          {/* Floating Engineering Badges at distinct Z-depths */}
          <motion.div
            className="dev-float-badge badge-db"
            animate={reduceMotion ? undefined : { y: [0, -8, 0], x: [0, 3, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            style={reduceMotion ? undefined : { transform: "translateZ(106px)" }}
            aria-hidden="true"
          >
            <Database size={13} />
            <span>SQL · DBMS</span>
          </motion.div>

          <motion.div
            className="dev-float-badge badge-git"
            animate={reduceMotion ? undefined : { y: [0, 7, 0], x: [0, -3, 0] }}
            transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            style={reduceMotion ? undefined : { transform: "translateZ(62px)" }}
            aria-hidden="true"
          >
            <GitBranch size={13} />
            <span>Git</span>
          </motion.div>

          <motion.div
            className="dev-float-badge badge-cpu"
            animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
            style={reduceMotion ? undefined : { transform: "translateZ(82px)" }}
            aria-hidden="true"
          >
            <Cpu size={13} />
            <span>DSA</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
