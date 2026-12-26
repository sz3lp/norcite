import * as React from "react";

interface NorciteMarkProps {
  size?: number;
  dark?: boolean;
  monochrome?: boolean;
  className?: string;
}

/**
 * Norcite folded ribbon N-monogram mark:
 * Deep navy chamfered vertical columns linked by a stepped cobalt ribbon slash.
 */
export function NorciteMark({
  size = 24,
  dark = false,
  monochrome = false,
  className,
}: NorciteMarkProps) {
  const pillar = dark ? "#F1F5F9" : "#0F1D32";
  const accent = monochrome
    ? pillar
    : dark
    ? "#3B82F6"
    : "#2563EB";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Left chamfered vertical column */}
      <polygon points="8,6 20,16 20,48 8,58" fill={pillar} />
      {/* Right chamfered vertical column */}
      <polygon points="44,16 56,6 56,58 44,48" fill={pillar} />
      {/* Center stepped diagonal ribbon slash */}
      <polygon
        points="20,16 32.5,27 29,30.5 44,48 44,58 29,40.5 32.5,37 20,25.5"
        fill={accent}
      />
      {/* Upper diagonal bridge completing the crisp N-fold */}
      <polygon points="20,16 20,25.5 44,48 44,38.5" fill={accent} opacity={monochrome ? 1 : 0.96} />
    </svg>
  );
}

interface NorciteLockupProps {
  dark?: boolean;
  className?: string;
  markSize?: number;
}

export function NorciteLockup({
  dark = false,
  className,
  markSize = 24,
}: NorciteLockupProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <NorciteMark size={markSize} dark={dark} className="shrink-0" />
      <span
        className={`text-[18px] font-bold tracking-[-0.03em] ${
          dark ? "text-surface" : "text-[#0F1D32]"
        }`}
      >
        Norcite
      </span>
    </span>
  );
}
