import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="#home"
      className={cn("logo group", className)}
      aria-label="PRIYANKA YADAV — back to home"
    >
      <span className="logo-monogram" aria-hidden="true">
        <svg viewBox="0 0 40 40" role="img" aria-label="PY monogram">
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M11 27.5V12.5h5.2a4.3 4.3 0 0 1 0 8.6H11M22 12.5l4.4 7.6L30.8 12.5M26.4 20.1v7.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="logo-wordmark">
          PRIYANKA<span className="logo-dot">.</span>
        </span>
      )}
    </Link>
  );
}
