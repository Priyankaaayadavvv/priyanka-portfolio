"use client";

import { cn } from "@/lib/utils";

export interface GroceryStockLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Original concept identity mark for GroceryStockManager.
 * Styled in soft sage green, warm champagne, and ivory to harmonize with the pastel editorial palette.
 */
export function GroceryStockLogo({ compact = false, className }: GroceryStockLogoProps) {
  return (
    <div className={cn("gs-logo-stage", compact && "is-compact", className)}>
      <div className="gs-logo-glow" aria-hidden="true" />
      <div className="gs-logo-badge">
        <svg
          viewBox="0 0 88 88"
          className="gs-logo-svg"
          role="img"
          aria-label="GroceryStockManager inventory concept icon"
        >
          <defs>
            <linearGradient id="gs-sage" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8DB39B" />
              <stop offset="100%" stopColor="#5D826B" />
            </linearGradient>
            <linearGradient id="gs-peach" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E6B89C" />
              <stop offset="100%" stopColor="#C17C64" />
            </linearGradient>
          </defs>

          <rect
            x="6"
            y="6"
            width="76"
            height="76"
            rx="20"
            fill="#FFFDFB"
            stroke="url(#gs-sage)"
            strokeWidth="2.5"
          />

          <polygon points="44,20 64,31 44,42 24,31" fill="url(#gs-sage)" opacity="0.95" />
          <polygon points="24,31 44,42 44,62 24,51" fill="#6F947D" />
          <polygon points="64,31 44,42 44,62 64,51" fill="#537560" />

          <polygon points="39,23 49,28.5 49,33.5 39,28" fill="url(#gs-peach)" />

          <line
            x1="18"
            y1="47"
            x2="70"
            y2="47"
            stroke="url(#gs-peach)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          <rect x="30" y="67" width="4" height="7" rx="1.5" fill="#5D826B" />
          <rect x="37" y="67" width="2" height="7" rx="1" fill="#C17C64" />
          <rect x="42" y="67" width="5" height="7" rx="1.5" fill="#8DB39B" />
          <rect x="50" y="67" width="2.5" height="7" rx="1" fill="#D5B8A0" />
          <rect x="55" y="67" width="4" height="7" rx="1.5" fill="#5D826B" />
        </svg>
      </div>

      {!compact && (
        <div className="gs-logo-copy">
          <strong>GroceryStockManager</strong>
          <span>Inventory · Alerts · Billing</span>
          <small>Original concept identity mark</small>
        </div>
      )}
    </div>
  );
}
