"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { personalProfile } from "@/data/portfolio";

/**
 * One-click editorial "Copy email" micro-interaction.
 */
export function CopyEmailButton({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(personalProfile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: focus mailto link cleanly
      window.location.href = `mailto:${personalProfile.email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-cursor="COPY"
      className={`copy-email-btn ${copied ? "is-copied" : ""} ${className}`}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${personalProfile.email}`}
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span>{copied ? "Email copied" : "Copy email"}</span>
    </button>
  );
}
