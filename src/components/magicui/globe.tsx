"use client";

import * as React from "react";
import createGlobe from "cobe";
import { cn } from "@/lib/utils";

interface GlobeProps {
  className?: string;
}

const AUDIT_CORRIDOR_MARKERS: { location: [number, number]; size: number; color?: [number, number, number] }[] = [
  { location: [47.6101, -122.2015], size: 0.085, color: [0.078, 0.325, 0.176] }, // Bellevue / Seattle HQ (#14532D)
  { location: [38.9072, -77.0369], size: 0.06, color: [0.059, 0.09, 0.165] },   // Washington, D.C.
  { location: [41.8781, -87.6298], size: 0.048, color: [0.059, 0.09, 0.165] },  // Chicago
  { location: [32.7767, -96.797], size: 0.045, color: [0.059, 0.09, 0.165] },   // Dallas
  { location: [33.749, -84.388], size: 0.045, color: [0.059, 0.09, 0.165] },    // Atlanta
  { location: [42.3601, -71.0589], size: 0.045, color: [0.059, 0.09, 0.165] },  // Boston
  { location: [39.7392, -104.9903], size: 0.042, color: [0.059, 0.09, 0.165] }, // Denver
  { location: [37.7749, -122.4194], size: 0.045, color: [0.059, 0.09, 0.165] }, // San Francisco
];

/**
 * Magic UI-style Cobe cartographic globe tuned to alabaster/slate institutional aesthetics.
 * Displays Bellevue/Seattle advisory corridor connected to major FAC filing regions.
 */
export function AuditCorridorGlobe({ className }: GlobeProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let phi = 0.25; // Front-center North America: Bellevue WA (-122W) to Washington D.C. (-77W)
    let width = 0;
    let isVisible = true;
    let pausedByDrag = false;
    let dragStartX = 0;
    let dragPhiOffset = 0;
    let rafId = 0;

    const onResize = () => {
      width = canvas.offsetWidth || 640;
    };
    onResize();

    let globe: ReturnType<typeof createGlobe> | null = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: width * 2,
        height: width * 2,
        phi,
        theta: 0.42,
        dark: 0,
        diffuse: 1.15,
        mapSamples: 14000,
        mapBrightness: 2.8,
        shading: 0.35,
        mapColor: [0.58, 0.64, 0.72],
        baseColor: [0.96, 0.968, 0.978],
        markerColor: [0.059, 0.09, 0.165],
        glowColor: [0.91, 0.93, 0.955],
        markerElevation: 0.015,
        arcWidth: 0.65,
        arcHeight: 0.24,
        markers: AUDIT_CORRIDOR_MARKERS,
        arcs: [
          { from: [47.6101, -122.2015], to: [38.9072, -77.0369], color: [0.059, 0.09, 0.165] },
          { from: [47.6101, -122.2015], to: [41.8781, -87.6298], color: [0.278, 0.333, 0.412] },
          { from: [47.6101, -122.2015], to: [32.7767, -96.797], color: [0.278, 0.333, 0.412] },
          { from: [47.6101, -122.2015], to: [42.3601, -71.0589], color: [0.078, 0.325, 0.176] },
        ],
      } as Parameters<typeof createGlobe>[1]);
    } catch {
      return;
    }

    const renderLoop = () => {
      if (!globe || !isVisible || document.hidden) return;
      if (!prefersReduced && !pausedByDrag) {
        phi += 0.0018;
      }
      globe.update({
        phi: phi + dragPhiOffset,
        width: width * 2,
        height: width * 2,
      });
      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    globe.update({ phi, width: width * 2, height: width * 2 });
    if (!prefersReduced) {
      rafId = requestAnimationFrame(renderLoop);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !prefersReduced && !document.hidden) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(renderLoop);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onPointerDown = (e: PointerEvent) => {
      pausedByDrag = true;
      dragStartX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!pausedByDrag) return;
      dragPhiOffset = (e.clientX - dragStartX) / 180;
      if (prefersReduced && globe) {
        globe.update({ phi: phi + dragPhiOffset, width: width * 2, height: width * 2 });
      }
    };
    const onPointerUp = () => {
      if (!pausedByDrag) return;
      phi += dragPhiOffset;
      dragPhiOffset = 0;
      pausedByDrag = false;
    };

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else if (isVisible && !prefersReduced) rafId = requestAnimationFrame(renderLoop);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      globe?.destroy();
    };
  }, []);

  return (
    <div
      className={cn(
        "relative mx-auto aspect-square w-full max-w-[760px] select-none",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive cartographic globe highlighting Bellevue headquarters and national Single Audit corridors"
        role="img"
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
