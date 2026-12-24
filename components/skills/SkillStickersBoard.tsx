"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import type { TechnicalSkillCategory } from "@/types/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

const STICKER_TILTS = [-6, 4, -3, 5, -5, 3, -4, 6, -2, 4, -7, 3, -4, 5, -3, 6, -5, 2, -6, 4];
const STICKER_TONES = ["cobalt", "amber", "neutral", "mint", "coral"] as const;

/**
 * Draggable 3D Die-Cut Vinyl Skill Stickers Board:
 * - Replaces the old constellation with playful draggable stickers for all 20 real skills.
 * - Tap/click any sticker to select it and highlight matching projects in the list alongside.
 * - Reset button snaps stickers neatly back to their resting scrapbook arrangement.
 */
export function SkillStickersBoard({
  categories,
  activeCategoryId,
  selectedSkill,
  onSelectSkill,
}: {
  categories: TechnicalSkillCategory[];
  activeCategoryId: string;
  selectedSkill: string | null;
  onSelectSkill: (skill: string, categoryId: string) => void;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [resetKey, setResetKey] = useState(0);

  const stickers = useMemo(() => {
    const out: Array<{
      skill: string;
      categoryId: string;
      tilt: number;
      tone: (typeof STICKER_TONES)[number];
    }> = [];
    let i = 0;
    for (const cat of categories) {
      for (const skill of cat.skills) {
        out.push({
          skill,
          categoryId: cat.id,
          tilt: STICKER_TILTS[i % STICKER_TILTS.length],
          tone: STICKER_TONES[i % STICKER_TONES.length],
        });
        i += 1;
      }
    }
    return out;
  }, [categories]);

  return (
    <div ref={boardRef} className="stickers-board" aria-label="Draggable 3D skill stickers">
      <div className="stickers-board-top">
        <span className="stickers-board-hint">Drag stickers around · Tap to match projects</span>
        <button
          type="button"
          className="stickers-reset-btn"
          onClick={() => setResetKey((k) => k + 1)}
          aria-label="Reset sticker positions"
        >
          <RotateCcw size={12} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div key={resetKey} className="stickers-cloud">
        {stickers.map((item) => {
          const isPicked = selectedSkill === item.skill;
          const inActiveCat = item.categoryId === activeCategoryId;
          return (
            <motion.button
              key={`${item.categoryId}-${item.skill}`}
              type="button"
              drag={!reduceMotion}
              dragConstraints={boardRef}
              dragElastic={0.18}
              dragMomentum={false}
              whileHover={reduceMotion ? undefined : { scale: 1.09, y: -4, rotate: 0, zIndex: 30 }}
              whileDrag={{ scale: 1.14, rotate: 0, zIndex: 40, cursor: "grabbing" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectSkill(item.skill, item.categoryId)}
              aria-pressed={isPicked}
              className={cn(
                "skill-sticker-3d",
                `tone-${item.tone}`,
                inActiveCat && "is-cat-active",
                isPicked && "is-picked"
              )}
              style={{ rotate: reduceMotion ? 0 : item.tilt }}
            >
              <span>{item.skill}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
