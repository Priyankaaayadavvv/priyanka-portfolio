"use client";

import { useId, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import {
  motion, useAnimationFrame, useMotionTemplate, useMotionValue, useSpring, useTransform,
} from "framer-motion";
import { ArrowUpRight, Briefcase, GitBranch, Mail, MapPin, RotateCw } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";
import "./lanyard.css";

const CENTER = 180; // half of the 360px scene
const DROP = 92; // resting strap length
const SKILLS = ["React", "Next.js", "Node.js", "Supabase"];

export function LanyardIdCard() {
  const reduce = useReducedMotionSafe();
  const [flipped, setFlipped] = useState(false);
  const dragged = useRef(false);
  const pathId = useId();

  // Card position: drag writes here, the strap reads from it
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const idle = useMotionValue(0);

  useAnimationFrame((t) => {
    if (!reduce) idle.set(Math.sin(t / 1100) * 1.8);
  });

  // Swing: follows the strap angle, then wobbles on an underdamped spring
  const targetAngle = useTransform(
    [x, y, idle],
    ([vx, vy, s]: number[]) => -Math.atan2(vx, DROP + 120 + vy) * (180 / Math.PI) * 0.8 + s
  );
  const angle = useSpring(targetAngle, { stiffness: 140, damping: 7, mass: 0.7 });

  // Both strap halves end exactly on the clip, and bow slightly as it moves
  const leftStrap = useTransform([x, y], ([vx, vy]: number[]) =>
    `M ${CENTER - 54} -10 Q ${CENTER - 27 + vx * 0.2} ${(DROP + vy) / 2} ${CENTER + vx} ${DROP + vy}`
  );
  const rightStrap = useTransform([x, y], ([vx, vy]: number[]) =>
    `M ${CENTER + 54} -10 Q ${CENTER + 27 + vx * 0.2} ${(DROP + vy) / 2} ${CENTER + vx} ${DROP + vy}`
  );

  // Pointer tilt and glare
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 200, damping: 20 });
  const sy = useSpring(py, { stiffness: 200, damping: 20 });
  const tiltX = useTransform(sy, [0, 1], [11, -11]);
  const tiltY = useTransform(sx, [0, 1], [-14, 14]);
  const gx = useTransform(sx, [0, 1], [0, 100]);
  const gy = useTransform(sy, [0, 1], [0, 100]);
  const hue = useTransform(sx, [0, 1], [90, 200]);
  const glare = useMotionTemplate`radial-gradient(220px circle at ${gx}% ${gy}%, rgba(255,255,255,.5), transparent 65%), linear-gradient(${hue}deg, transparent 25%, rgba(120,140,255,.35) 42%, rgba(80,230,200,.3) 52%, rgba(255,140,190,.3) 62%, transparent 78%)`;

  function move(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  function leave() {
    px.set(0.5);
    py.set(0.5);
  }

  // A drag must never count as a click
  function guardClick(e: MouseEvent) {
    if (dragged.current && e.detail !== 0) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  function tapToFlip(e: MouseEvent) {
    if ((e.target as HTMLElement).closest("a, button")) return;
    setFlipped((f) => !f);
  }

  const links = [
    { href: `mailto:${personalProfile.email}`, label: personalProfile.email, Icon: Mail },
    { href: personalProfile.linkedinUrl, label: "LinkedIn", Icon: Briefcase },
    { href: personalProfile.githubUrl, label: "GitHub", Icon: GitBranch },
  ];

  return (
    <motion.div
      className="lc-scene"
      initial={reduce ? false : { y: -140, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 11 }}
    >
      <svg className="lc-straps" width="360" height={DROP} aria-hidden="true">
        <motion.path id={pathId} className="lc-strap" d={leftStrap} />
        <motion.path className="lc-strap" d={rightStrap} />
        <motion.path className="lc-stitch" d={leftStrap} />
        <motion.path className="lc-stitch" d={rightStrap} />
        <text className="lc-strap-text" dy="3">
          <textPath href={`#${pathId}`} startOffset="12%">
            {personalProfile.fullName}
          </textPath>
        </text>
      </svg>

      <motion.div
        className="lc-hanger"
        style={{ x, y, rotate: reduce ? 0 : angle }}
        drag={!reduce}
        dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
        dragElastic={0.55}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 9 }}
        whileDrag={{ scale: 1.03 }}
        onPointerDownCapture={() => (dragged.current = false)}
        onDragStart={() => (dragged.current = true)}
      >
        <div className="lc-clip" aria-hidden="true" />

        <div className="lc-stage" onPointerMove={move} onPointerLeave={leave}>
          <motion.div
            className="lc-layer"
            style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY }}
          >
            <motion.div
              className={cn("lc-layer lc-flipper", reduce && "lc-flat")}
              initial={false}
              animate={
                reduce
                  ? undefined
                  : { rotateY: flipped ? 180 : 0, scale: [1, 1.06, 1] }
              }
              transition={{
                rotateY: { type: "spring", stiffness: 90, damping: 13 },
                scale: { duration: 0.55 },
              }}
              onClickCapture={guardClick}
              onClick={tapToFlip}
            >
              {/* Front */}
              <div className={cn("lc-face lc-front", flipped && "lc-hidden")} aria-hidden={flipped}>
                <span className="lc-slot" />
                <div className="lc-top">
                  <span>Developer pass</span>
                  <span className="lc-chip">2024–28</span>
                </div>
                <div className="lc-photo">
                  <Image
                    src={personalProfile.portraitPath}
                    alt={personalProfile.fullName}
                    fill
                    sizes="320px"
                    draggable={false}
                  />
                  <span className="lc-scan" aria-hidden="true" />
                </div>
                <div className="lc-copy">
                  <strong>{personalProfile.fullName}</strong>
                  <span>{personalProfile.identity}</span>
                  <p>
                    <MapPin size={12} aria-hidden="true" />
                    {personalProfile.location}
                  </p>
                </div>
                <button type="button" className="lc-btn" onClick={() => setFlipped(true)} tabIndex={flipped ? -1 : 0}>
                  <RotateCw size={13} aria-hidden="true" /> Flip for links
                </button>
                {!reduce && <motion.span className="lc-glare" style={{ background: glare }} />}
              </div>

              {/* Back */}
              <div className={cn("lc-face lc-back", !flipped && "lc-hidden")} aria-hidden={!flipped}>
                <span className="lc-slot" />
                <div className="lc-copy">
                  <strong>Let’s build something</strong>
                  <span>{personalProfile.fullName}</span>
                </div>

                <div className="lc-links">
                  {links.map(({ href, label, Icon }, i) => (
                    <motion.a
                      key={label}
                      href={href}
                      className="lc-link"
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      draggable={false}
                      tabIndex={flipped ? 0 : -1}
                      initial={false}
                      animate={reduce || flipped ? { x: 0, opacity: 1 } : { x: 40, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 18, delay: flipped ? 0.25 + i * 0.09 : 0 }}
                      whileHover={{ scale: 1.035 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{label}</span>
                      <ArrowUpRight className="lc-arrow" size={14} aria-hidden="true" />
                    </motion.a>
                  ))}
                </div>

                <ul className="lc-skills">
                  {SKILLS.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="lc-barcode" aria-hidden="true" />
                <button type="button" className="lc-btn" onClick={() => setFlipped(false)} tabIndex={flipped ? 0 : -1}>
                  <RotateCw size={13} aria-hidden="true" /> Flip back
                </button>
                {!reduce && <motion.span className="lc-glare" style={{ background: glare }} />}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
