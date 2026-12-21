"use client";

import { cn } from "@/lib/utils";

export interface GroceryStockLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Newly designed original project identity mark for GroceryStockManager.
 * NOTE: Not an official pre-existing logo (the deployed app only uses a store emoji favicon).
 * Visual motif: stacked inventory crates + barcode scan line in emerald & warm amber.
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
          aria-label="GroceryStockManager newly designed inventory concept icon"
        >
          <defs>
            <linearGradient id="gs-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="gs-amber" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>

          {/* Rounded frame */}
          <rect x="6" y="6" width="76" height="76" rx="20" fill="rgba(10,16,24,0.88)" stroke="url(#gs-emerald)" strokeWidth="2.5" />

          {/* Stacked isometric inventory crates */}
          <polygon points="44,20 64,31 44,42 24,31" fill="url(#gs-emerald)" opacity="0.95" />
          <polygon points="24,31 44,42 44,62 24,51" fill="#065F46" />
          <polygon points="64,31 44,42 44,62 64,51" fill="#047857" />

          {/* Top crate tape / stock highlight */}
          <polygon points="39,23 49,28.5 49,33.5 39,28" fill="url(#gs-amber)" />

          {/* Scanner beam line across crate */}
          <line x1="18" y1="47" x2="70" y2="47" stroke="url(#gs-amber)" strokeWidth="2.8" strokeLinecap="round" />

          {/* Barcode tick dots below */}
          <rect x="30" y="67" width="4" height="7" rx="1.5" fill="#34D399" />
          <rect x="37" y="67" width="2" height="7" rx="1" fill="#FBBF24" />
          <rect x="42" y="67" width="5" height="7" rx="1.5" fill="#34D399" />
          <rect x="50" y="67" width="2.5" height="7" rx="1" fill="#A7F3D0" />
          <rect x="55" y="67" width="4" height="7" rx="1.5" fill="#FBBF24" />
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
