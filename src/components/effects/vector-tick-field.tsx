"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface VectorTickFieldProps {
  className?: string;
}

interface CellState {
  amount: number;
  angle: number;
}

/**
 * Cursor-reactive vector field (kinetic tick grid) for the hero section.
 * Resting straight vertical lines smoothly rotate into diagonal slashes,
 * grow longer/bolder, and darken toward navy as the cursor passes nearby,
 * then ease back to straight vertical ticks when the cursor moves away.
 */
export function VectorTickField({ className }: VectorTickFieldProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spacingX = 28;
    const spacingY = 24;
    const radius = 190;
    const baseLength = 7;
    const maxLength = 21;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cells: CellState[] = [];
    let rafId = 0;
    let visible = true;

    const pointer = { x: -9999, y: -9999, active: false };

    const rebuildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / spacingX) + 1;
      rows = Math.ceil(height / spacingY) + 1;
      cells = Array.from({ length: cols * rows }, () => ({ amount: 0, angle: 0 }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Gentle vertical fade at bottom edge so hero transitions seamlessly
      const fadeStart = height * 0.72;
      const offsetX = (width - (cols - 1) * spacingX) * 0.5;
      const offsetY = (height - (rows - 1) * spacingY) * 0.5;

      let anyMoving = false;

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * spacingY;
        const bottomFade = y > fadeStart ? Math.max(0, 1 - (y - fadeStart) / Math.max(1, height - fadeStart)) : 1;
        if (bottomFade <= 0.02) continue;

        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacingX;
          const idx = r * cols + c;
          const cell = cells[idx];

          let targetAmount = 0;
          let targetAngle = 0;

          if (!prefersReduced && pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);

            if (dist < radius) {
              const norm = 1 - dist / radius;
              targetAmount = norm * norm; // smooth quadratic falloff
              // Turn straight vertical ticks (0 rad) cleanly into diagonal slashes (~40-48 deg)
              // with a subtle magnetic lean from horizontal pointer side
              const lean = Math.max(-0.18, Math.min(0.18, (dx / radius) * 0.24));
              targetAngle = targetAmount * (Math.PI * 0.25 + lean);
            }
          }

          cell.amount += (targetAmount - cell.amount) * 0.14;
          cell.angle += (targetAngle - cell.angle) * 0.14;

          if (Math.abs(cell.amount - targetAmount) > 0.002 || Math.abs(cell.angle - targetAngle) > 0.002) {
            anyMoving = true;
          } else {
            cell.amount = targetAmount;
            cell.angle = targetAngle;
          }

          const amt = cell.amount;
          const len = baseLength + (maxLength - baseLength) * amt;
          const lineWidth = 1 + amt * 0.9;

          // Interpolate muted warm gray -> Norcite cobalt (#2563EB)
          const red = Math.round(108 + (37 - 108) * amt);
          const green = Math.round(106 + (99 - 106) * amt);
          const blue = Math.round(98 + (235 - 98) * amt);
          const alpha = (0.24 + amt * 0.68) * bottomFade;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(cell.angle);
          ctx.beginPath();
          ctx.moveTo(0, -len * 0.5);
          ctx.lineTo(0, len * 0.5);
          ctx.lineWidth = lineWidth;
          ctx.lineCap = "round";
          ctx.strokeStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.stroke();
          ctx.restore();
        }
      }

      if (!prefersReduced && visible && !document.hidden && (pointer.active || anyMoving)) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const kick = () => {
      if (!rafId && visible && !document.hidden && !prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      const insideY = e.clientY >= rect.top - 40 && e.clientY <= rect.bottom + 40;
      const insideX = e.clientX >= rect.left - 40 && e.clientX <= rect.right + 40;
      if (insideX && insideY) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
      kick();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      kick();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible) kick();
        else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 }
    );

    const onResize = () => {
      rebuildGrid();
      drawFrame();
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (visible) {
        kick();
      }
    };

    rebuildGrid();
    drawFrame();
    observer.observe(canvas);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
