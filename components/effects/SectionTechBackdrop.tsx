"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { TECH_BRANDS, TechBrandIcon, type TechBrandId } from "@/components/effects/TechBrandIcons";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

export type BackdropVariant =
  | "code-syntax"
  | "academic-nodes"
  | "orbit-grid"
  | "timeline-traces"
  | "constellation-glyphs"
  | "spotlight-facets"
  | "vault-grid"
  | "signal-arcs";

interface BackdropGlyph {
  text?: string;
  icon?: TechBrandId;
  x: string;
  y: string;
  offset: number;
  dur: number;
  amp: number;
  size?: "sm" | "md" | "lg";
}

const SECTION_GLYPHS: Record<BackdropVariant, BackdropGlyph[]> = {
  "code-syntax": [
    { text: "const build = () =>", x: "2%", y: "10%", offset: -26, dur: 7.2, amp: 10, size: "sm" },
    { icon: "react", x: "91%", y: "14%", offset: 28, dur: 6.4, amp: 12 },
    { icon: "python", x: "92%", y: "72%", offset: -22, dur: 7.0, amp: 11 },
    { text: "{ ideas }", x: "3%", y: "76%", offset: 22, dur: 7.8, amp: 9, size: "md" },
    { icon: "typescript", x: "86%", y: "44%", offset: 18, dur: 6.8, amp: 10 },
    { text: "/>", x: "9%", y: "42%", offset: -18, dur: 8.2, amp: 11, size: "lg" },
  ],
  "academic-nodes": [
    { text: "DSA", x: "3%", y: "14%", offset: -22, dur: 6.8, amp: 9, size: "md" },
    { icon: "java", x: "91%", y: "18%", offset: 24, dur: 6.5, amp: 12 },
    { icon: "cpp", x: "4%", y: "50%", offset: -20, dur: 7.4, amp: 10 },
    { text: "DBMS", x: "88%", y: "48%", offset: 22, dur: 7.1, amp: 9, size: "md" },
    { icon: "sql", x: "91%", y: "78%", offset: -18, dur: 6.9, amp: 11 },
    { text: "OOP", x: "5%", y: "80%", offset: 20, dur: 7.6, amp: 9, size: "sm" },
  ],
  "orbit-grid": [
    { icon: "nextjs", x: "2%", y: "14%", offset: -28, dur: 6.2, amp: 12 },
    { icon: "supabase", x: "92%", y: "16%", offset: 30, dur: 6.6, amp: 13 },
    { icon: "openai", x: "93%", y: "48%", offset: -20, dur: 6.4, amp: 11 },
    { icon: "nodejs", x: "3%", y: "78%", offset: 24, dur: 7.2, amp: 12 },
    { icon: "mongodb", x: "91%", y: "80%", offset: -24, dur: 7.0, amp: 11 },
    { icon: "react", x: "3%", y: "46%", offset: 18, dur: 7.6, amp: 10 },
  ],
  "timeline-traces": [
    { icon: "git", x: "3%", y: "18%", offset: -20, dur: 6.9, amp: 11 },
    { icon: "github", x: "92%", y: "22%", offset: 24, dur: 6.4, amp: 12 },
    { icon: "vscode", x: "92%", y: "54%", offset: -18, dur: 7.4, amp: 10 },
    { icon: "microsoft", x: "3%", y: "52%", offset: 20, dur: 7.1, amp: 10 },
    { text: "docs/", x: "88%", y: "82%", offset: -18, dur: 7.7, amp: 9, size: "sm" },
    { text: "team[]", x: "4%", y: "82%", offset: 20, dur: 7.5, amp: 9, size: "sm" },
  ],
  "constellation-glyphs": [
    { icon: "python", x: "2%", y: "16%", offset: -24, dur: 6.6, amp: 12 },
    { icon: "javascript", x: "92%", y: "18%", offset: 24, dur: 6.8, amp: 12 },
    { icon: "typescript", x: "91%", y: "78%", offset: -26, dur: 6.3, amp: 13 },
    { icon: "html", x: "3%", y: "50%", offset: 20, dur: 7.2, amp: 10 },
    { icon: "css", x: "92%", y: "48%", offset: -20, dur: 7.0, amp: 10 },
    { text: "λ", x: "5%", y: "80%", offset: 20, dur: 7.9, amp: 11, size: "lg" },
  ],
  "spotlight-facets": [
    { icon: "gemini", x: "3%", y: "16%", offset: -22, dur: 6.2, amp: 12 },
    { icon: "aws", x: "91%", y: "18%", offset: 24, dur: 6.8, amp: 11 },
    { icon: "perplexity", x: "92%", y: "52%", offset: -18, dur: 7.2, amp: 11 },
    { icon: "cloud", x: "91%", y: "80%", offset: -20, dur: 7.5, amp: 10 },
    { text: "Top 8", x: "4%", y: "50%", offset: 18, dur: 7.0, amp: 8, size: "sm" },
    { text: "◆", x: "5%", y: "80%", offset: 22, dur: 7.8, amp: 10, size: "lg" },
  ],
  "vault-grid": [
    { icon: "aws", x: "2%", y: "16%", offset: -24, dur: 6.5, amp: 12 },
    { icon: "mongodb", x: "92%", y: "18%", offset: 26, dur: 6.9, amp: 12 },
    { icon: "microsoft", x: "3%", y: "50%", offset: 20, dur: 7.3, amp: 10 },
    { icon: "cloud", x: "92%", y: "50%", offset: -20, dur: 7.0, amp: 11 },
    { icon: "openai", x: "3%", y: "82%", offset: -18, dur: 6.7, amp: 11 },
    { icon: "perplexity", x: "91%", y: "82%", offset: 22, dur: 7.2, amp: 10 },
  ],
  "signal-arcs": [
    { icon: "github", x: "4%", y: "22%", offset: -18, dur: 7.0, amp: 10 },
    { icon: "cloud", x: "91%", y: "22%", offset: 20, dur: 6.8, amp: 11 },
    { icon: "openai", x: "90%", y: "70%", offset: -18, dur: 7.3, amp: 10 },
    { text: "hello@", x: "5%", y: "74%", offset: 18, dur: 7.6, amp: 9, size: "sm" },
  ],
};

/**
 * Distinct, continuously animated technology backdrops tailored to every section.
 * Clearly visible along outer margins while keeping center content 100% readable.
 */
export function SectionTechBackdrop({
  variant,
  className,
}: {
  variant: BackdropVariant;
  className?: string;
}) {
  const reduceMotion = useReducedMotionSafe();
  const items = SECTION_GLYPHS[variant];

  return (
    <div
      className={cn("stb-layer", `stb-${variant}`, className)}
      aria-hidden="true"
    >
      {/* Variant-specific structural linework */}
      {variant === "code-syntax" && <span className="stb-diagonal-grid" />}
      {variant === "academic-nodes" && <span className="stb-line-grid" />}
      {variant === "orbit-grid" && <span className="stb-orbit-arc" />}
      {variant === "timeline-traces" && <span className="stb-trace-lines" />}
      {variant === "constellation-glyphs" && <span className="stb-dot-matrix" />}
      {variant === "spotlight-facets" && <span className="stb-facet-ribbon" />}
      {variant === "vault-grid" && <span className="stb-ledger-lines" />}
      {variant === "signal-arcs" && <span className="stb-signal-rings" />}

      {items.map((item, idx) => {
        const brandAccent = item.icon ? TECH_BRANDS[item.icon].accent : undefined;
        return (
          <ParallaxLayer
            key={`${variant}-${idx}`}
            offset={item.offset}
            className="stb-item-pos"
          >
            <motion.span
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [0, -item.amp, 2, 0],
                      rotateZ: item.icon ? [-4, 4, -4] : [-2, 2, -2],
                    }
              }
              transition={{
                duration: item.dur,
                delay: idx * 0.35,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={
                {
                  left: item.x,
                  top: item.y,
                  ["--stb-accent" as string]: brandAccent,
                } as CSSProperties
              }
              className={cn(
                "stb-glyph",
                item.icon ? "is-icon" : `is-text size-${item.size ?? "sm"}`
              )}
            >
              {item.icon ? <TechBrandIcon id={item.icon} /> : item.text}
            </motion.span>
          </ParallaxLayer>
        );
      })}
    </div>
  );
}
