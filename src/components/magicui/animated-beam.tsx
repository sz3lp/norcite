"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface AnimatedBeamProps {
  className?: string;
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  pathColor?: string;
  beamColor?: string;
  beamAccent?: string;
  duration?: number;
  delay?: number;
}

/**
 * Magic UI-style AnimatedBeam calibrated for institutional advisory:
 * razor-thin steel track with a restrained deep-navy or forest citation pulse.
 */
export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  pathColor = "#CBD5E1",
  beamColor = "#0F172A",
  beamAccent = "#14532D",
  duration = 4.6,
  delay = 0,
}: AnimatedBeamProps) {
  const id = React.useId().replace(/:/g, "");
  const [pathD, setPathD] = React.useState("");
  const [svgSize, setSvgSize] = React.useState({ width: 0, height: 0 });

  React.useEffect(() => {
    const updatePath = () => {
      const container = containerRef.current;
      const fromEl = fromRef.current;
      const toEl = toRef.current;
      if (!container || !fromEl || !toEl) return;

      const cRect = container.getBoundingClientRect();
      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const startX = fRect.left - cRect.left + fRect.width / 2;
      const startY = fRect.top - cRect.top + fRect.height / 2;
      const endX = tRect.left - cRect.left + tRect.width / 2;
      const endY = tRect.top - cRect.top + tRect.height / 2;

      const controlX = (startX + endX) / 2;
      const controlY = (startY + endY) / 2 - curvature;

      setSvgSize({ width: cRect.width, height: cRect.height });
      setPathD(`M ${startX},${startY} Q ${controlX},${controlY} ${endX},${endY}`);
    };

    updatePath();
    const ro = new ResizeObserver(updatePath);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", updatePath);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [containerRef, fromRef, toRef, curvature]);

  if (!pathD || svgSize.width === 0) return null;

  return (
    <svg
      fill="none"
      width={svgSize.width}
      height={svgSize.height}
      viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
      className={cn("pointer-events-none absolute inset-0 z-0", className)}
      aria-hidden="true"
    >
      <path d={pathD} stroke={pathColor} strokeWidth={1.25} strokeLinecap="round" />
      <path
        d={pathD}
        stroke={`url(#beam-${id})`}
        strokeWidth={2}
        strokeLinecap="round"
        strokeOpacity={0.9}
      />
      <defs>
        <motion.linearGradient
          id={`beam-${id}`}
          gradientUnits="userSpaceOnUse"
          initial={{
            x1: reverse ? "100%" : "0%",
            x2: reverse ? "112%" : "-12%",
            y1: "0%",
            y2: "0%",
          }}
          animate={{
            x1: reverse ? ["105%", "-15%"] : ["-15%", "105%"],
            x2: reverse ? ["120%", "0%"] : ["0%", "120%"],
            y1: ["0%", "0%"],
            y2: ["0%", "0%"],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: [0.35, 0, 0.25, 1],
          }}
        >
          <stop stopColor={beamColor} stopOpacity="0" />
          <stop offset="35%" stopColor={beamColor} stopOpacity="0.85" />
          <stop offset="70%" stopColor={beamAccent} stopOpacity="0.7" />
          <stop offset="100%" stopColor={beamAccent} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
