"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface LiquidGlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "light" | "dark";
  interactive?: boolean;
}

/**
 * KokonutUI-inspired light/dark architectural liquid glass container.
 * Uses subtle specular edge reflection following pointer coordinates on desktop
 * without neon glow or distracting chromatic distortion.
 */
export function LiquidGlassSurface({
  className,
  tone = "light",
  interactive = false,
  onPointerMove,
  children,
  ...props
}: LiquidGlassSurfaceProps) {
  const [spot, setSpot] = React.useState<{ x: number; y: number } | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactive && e.pointerType === "mouse") {
      const rect = e.currentTarget.getBoundingClientRect();
      setSpot({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    }
    onPointerMove?.(e);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => interactive && setSpot(null)}
      className={cn(
        "relative overflow-hidden rounded-[2px]",
        tone === "light" ? "liquid-glass-light text-navy" : "liquid-glass-dark text-surface",
        className
      )}
      {...props}
    >
      {interactive && spot && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background:
              tone === "light"
                ? `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.68), transparent 70%)`
                : `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(226,232,240,0.16), transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface LiquidGlassPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  dotColor?: "verified" | "exception" | "navy" | "none";
}

export function LiquidGlassPill({
  className,
  dotColor = "none",
  children,
  ...props
}: LiquidGlassPillProps) {
  return (
    <span
      className={cn(
        "liquid-glass-light inline-flex items-center gap-2 rounded-[2px] px-2.5 py-1 font-mono text-[11px] font-medium text-navy",
        className
      )}
      {...props}
    >
      {dotColor !== "none" && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            dotColor === "verified" && "bg-verified",
            dotColor === "exception" && "bg-exception",
            dotColor === "navy" && "bg-navy"
          )}
        />
      )}
      {children}
    </span>
  );
}
