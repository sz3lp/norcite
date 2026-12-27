"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface Bubble {
  /** 0 = start (left edge), 1 = end (right edge) */
  progress: number;
  speed: number;
  /** Which input lane (0 = top, 1 = bottom) or output lane */
  lane: 0 | 1;
  radius: number;
  phase: number;
  amplitude: number;
  /** Slight tint offset */
  tint: "navy" | "slate" | "sand" | "verified";
}

interface BubbleStreamCanvasProps {
  className?: string;
}

const COLOR_MAP: Record<Bubble["tint"], { fill: string; stroke: string }> = {
  navy: { fill: "rgba(11, 19, 32, 0.2)", stroke: "rgba(11, 19, 32, 0.44)" },
  slate: { fill: "rgba(37, 99, 235, 0.22)", stroke: "rgba(37, 99, 235, 0.48)" },
  sand: { fill: "rgba(166, 154, 134, 0.28)", stroke: "rgba(122, 110, 92, 0.44)" },
  verified: { fill: "rgba(20, 83, 45, 0.22)", stroke: "rgba(20, 83, 45, 0.48)" },
};

function seedBubbles(count: number): Bubble[] {
  const tints: Bubble["tint"][] = ["navy", "slate", "sand", "verified"];
  return Array.from({ length: count }, (_, i) => {
    const jitter = (Math.sin(i * 12.9898 + 4.1414) * 0.5 + 0.5) * 0.08;
    const progress = (i / count + jitter) % 1;
    // Mix fine micro-bubbles with medium glass orbs for a cohesive dense stream
    const sizeRoll = (i * 43) % 100;
    const radius = sizeRoll < 45 ? 1.8 + (sizeRoll / 45) * 1.9 : 3.2 + ((sizeRoll - 45) / 55) * 4.4;
    return {
      progress,
      speed: 0.058 + ((i * 37) % 100) / 1300,
      lane: (i % 2) as 0 | 1,
      radius,
      phase: i * 0.93,
      amplitude: 5 + ((i * 29) % 19),
      tint: tints[i % tints.length],
    };
  });
}

/**
 * Containerless flowing bubble stream moving from source inputs into the
 * center Norcite engine and dispersing softly toward deliverable outputs.
 * Reacts subtly to pointer proximity and pauses when offscreen/hidden.
 */
export function BubbleStreamCanvas({ className }: BubbleStreamCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bubbles = seedBubbles(135);
    const pointer = { x: -9999, y: -9999, active: false };

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getPointOnStream = (b: Bubble, timeSec: number) => {
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const topLaneY = height * 0.28;
      const bottomLaneY = height * 0.72;
      const laneY = b.lane === 0 ? topLaneY : bottomLaneY;

      const x = b.progress * (width - 20) + 10;

      // Smoothly converge from upper/lower input lanes to center engine (0.5),
      // then fan back out smoothly toward output anchors.
      const distFromCenter = Math.abs(b.progress - 0.5) * 2; // 0 at center, 1 at edges
      const convergeEase = Math.pow(distFromCenter, 1.35);
      let y = centerY + (laneY - centerY) * convergeEase;

      // Gentle organic drift that tightens as bubbles enter the engine
      const driftWeight = 0.25 + convergeEase * 0.75;
      y += Math.sin(timeSec * 1.4 + b.phase + b.progress * 5.2) * b.amplitude * driftWeight;

      // Subtle pointer repulsion when mouse hovers through the stream
      if (pointer.active) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < 120 && d > 0.1) {
          const force = (1 - d / 120) * 18;
          y += (dy / d) * force;
        }
      }

      // Edge fade & slight scale-up as bubbles approach the center engine
      const edgeFade = Math.min(1, b.progress * 6, (1 - b.progress) * 6);
      const centerFade = b.progress > 0.43 && b.progress < 0.57
        ? Math.max(0.28, Math.abs(b.progress - 0.5) / 0.07)
        : 1;

      const alpha = edgeFade * centerFade;
      const isRightSide = b.progress >= 0.5;

      return { x, y, alpha, isRightSide };
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const timeSec = now / 1000;

      ctx.clearRect(0, 0, width, height);

      for (const b of bubbles) {
        if (!prefersReduced) {
          b.progress += b.speed * dt;
          if (b.progress > 1) {
            b.progress -= 1;
          }
        }

        const { x, y, alpha, isRightSide } = getPointOnStream(b, timeSec);
        if (alpha <= 0.02) continue;

        const palette = isRightSide
          ? b.lane === 0
            ? COLOR_MAP.verified
            : COLOR_MAP.navy
          : COLOR_MAP[b.tint === "verified" ? "slate" : b.tint];

        // Scale slightly larger near the inputs and soften cleanly through center
        const scale = 0.85 + Math.sin(timeSec * 1.8 + b.phase) * 0.15;
        const r = b.radius * scale;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = palette.fill;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = palette.stroke;
        ctx.stroke();

        // Crisp tiny specular bubble glint
        if (r >= 3.5) {
          ctx.beginPath();
          ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.22, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
          ctx.fill();
        }
        ctx.restore();
      }

      if (!prefersReduced && visible && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible && !prefersReduced && !document.hidden) {
          lastTime = performance.now();
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0 }
    );

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (visible && !prefersReduced) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(performance.now());
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    />
  );
}
