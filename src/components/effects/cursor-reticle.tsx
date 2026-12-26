"use client";

import * as React from "react";
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface RiveCanvasOverlayProps {
  src: string;
  stateMachine: string;
  coords: { x: number; y: number };
}

function RiveCursorLayer({ src, stateMachine, coords }: RiveCanvasOverlayProps) {
  const { rive, RiveComponent } = useRive({
    src,
    stateMachines: stateMachine,
    autoplay: true,
  });

  const xInput = useStateMachineInput(rive, stateMachine, "inputX");
  const yInput = useStateMachineInput(rive, stateMachine, "inputY");

  React.useEffect(() => {
    if (xInput) xInput.value = coords.x;
    if (yInput) yInput.value = coords.y;
  }, [coords.x, coords.y, xInput, yInput]);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 opacity-85">
      <RiveComponent className="h-full w-full" />
    </div>
  );
}

interface CitationCursorStageProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Rive-ready interactive cursor wrapper for the Executive Risk Scorecard.
 * When `siteConfig.riveCursorSrc` is set, pipes normalized pointer coords (0–100)
 * straight into a Rive state machine. By default, renders a restrained optical
 * drafting reticle showing live ledger axis coordinates on desktop hover.
 */
export function CitationCursorStage({ children, className }: CitationCursorStageProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(false);
  const [coords, setCoords] = React.useState({ x: 50, y: 50 });
  const [px, setPx] = React.useState({ x: 0, y: 0 });
  const [canHover, setCanHover] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanHover(media.matches && !reduced.matches);
    update();
    media.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    setPx({ x, y });
    setCoords({
      x: Math.round((x / Math.max(1, rect.width)) * 100),
      y: Math.round((y / Math.max(1, rect.height)) * 100),
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => canHover && setActive(true)}
      onMouseLeave={() => setActive(false)}
      onMouseMove={handleMouseMove}
      className={cn("relative", className)}
    >
      {children}

      {canHover && siteConfig.riveCursorSrc && (
        <RiveCursorLayer
          src={siteConfig.riveCursorSrc}
          stateMachine={siteConfig.riveStateMachine}
          coords={coords}
        />
      )}

      {canHover && active && !siteConfig.riveCursorSrc && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[2px]"
        >
          {/* Thin architectural crosshair lines */}
          <div
            className="absolute inset-x-0 h-px bg-navy/10"
            style={{ transform: `translateY(${px.y}px)` }}
          />
          <div
            className="absolute inset-y-0 w-px bg-navy/10"
            style={{ transform: `translateX(${px.x}px)` }}
          />
          {/* Corner optical loupe reticle */}
          <div
            className="absolute -ml-3 -mt-3 h-6 w-6 transition-transform duration-75 ease-out"
            style={{ transform: `translate(${px.x}px, ${px.y}px)` }}
          >
            <span className="absolute left-0 top-0 h-1.5 w-1.5 border-l border-t border-navy/60" />
            <span className="absolute right-0 top-0 h-1.5 w-1.5 border-r border-t border-navy/60" />
            <span className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b border-l border-navy/60" />
            <span className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-navy/60" />
          </div>
          {/* Live coordinate chip */}
          <div
            className="absolute right-2.5 top-2.5 rounded-[2px] border border-border bg-surface/90 px-2 py-0.5 font-mono text-[10px] font-medium text-muted font-tabular backdrop-blur-sm"
          >
            REF {String(coords.x).padStart(2, "0")}:{String(coords.y).padStart(2, "0")}
          </div>
        </div>
      )}
    </div>
  );
}
