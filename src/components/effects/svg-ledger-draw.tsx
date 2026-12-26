"use client";

import * as React from "react";
import { animate, svg } from "animejs";
import { cn } from "@/lib/utils";

interface SvgLedgerDrawProps {
  className?: string;
  variant?: "pipeline" | "governance";
}

/**
 * Scroll-scrubbed Anime.js v5 SVG hairline progression.
 * Draws smoothly forward and backward as the visitor scrolls past the section.
 */
export function SvgLedgerDraw({ className, variant = "pipeline" }: SvgLedgerDrawProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const paths = Array.from(el.querySelectorAll<SVGGeometryElement>(".ledger-trace"));
    if (!paths.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      paths.forEach((p) => {
        p.style.strokeDashoffset = "0";
        p.style.opacity = "1";
      });
      return;
    }

    const drawables = svg.createDrawable(paths);
    const anim = animate(drawables, {
      draw: ["0 0", "0 1"],
      ease: "linear",
      duration: 1000,
      delay: (_el, idx) => (idx ?? 0) * 140,
      autoplay: false,
    });

    let rafId = 0;
    const syncToScroll = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.92;
      const end = vh * 0.34;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
      anim.seek(progress * anim.duration);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncToScroll);
    };

    syncToScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      anim.revert?.();
    };
  }, []);

  if (variant === "governance") {
    return (
      <div ref={containerRef} className={cn("w-full overflow-x-auto", className)}>
        <svg
          viewBox="0 0 920 156"
          className="h-auto w-full min-w-[660px]"
          role="img"
          aria-label="Data isolation diagram from anonymized input to 7-day purge"
        >
          <path className="ledger-trace" d="M 208 78 L 264 78" stroke="#111827" strokeWidth="1.5" fill="none" />
          <path className="ledger-trace" d="M 480 78 L 536 78" stroke="#14532D" strokeWidth="1.5" fill="none" />
          <path className="ledger-trace" d="M 732 78 L 774 78" stroke="#8F1D1D" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
          <path className="ledger-trace" d="M 254 20 L 490 20 L 490 136 L 254 136 Z" stroke="#C8C6BD" strokeWidth="1" strokeDasharray="3 3" fill="none" />

          <rect x="12" y="34" width="196" height="88" rx="2" fill="#FFFFFF" stroke="#111827" strokeWidth="1.25" />
          <text x="26" y="60" fill="#525866" fontSize="10.5" fontFamily="sans-serif">Input files</text>
          <text x="26" y="83" fill="#111827" fontSize="14" fontFamily="sans-serif" fontWeight="500">Anonymized GL + NOA</text>
          <text x="26" y="103" fill="#525866" fontSize="10.5" fontFamily="sans-serif">No SSNs or donor PII</text>

          <rect x="264" y="34" width="216" height="88" rx="2" fill="#F5F5F3" stroke="#111827" strokeWidth="1.25" />
          <text x="278" y="60" fill="#525866" fontSize="10.5" fontFamily="sans-serif">ZDR API boundary</text>
          <text x="278" y="83" fill="#111827" fontSize="14" fontFamily="sans-serif" fontWeight="500">Clause Citation Lock</text>
          <text x="278" y="103" fill="#525866" fontSize="10.5" fontFamily="sans-serif">Exact NOA page and quote</text>

          <rect x="536" y="34" width="196" height="88" rx="2" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.25" />
          <text x="550" y="60" fill="#14532D" fontSize="10.5" fontFamily="sans-serif">Deterministic checks</text>
          <text x="550" y="83" fill="#111827" fontSize="14" fontFamily="sans-serif" fontWeight="500">Python Rule Engine</text>
          <text x="550" y="103" fill="#525866" fontSize="10.5" fontFamily="sans-serif">Reproducible calculations</text>

          <rect x="774" y="34" width="134" height="88" rx="2" fill="#FBF2F2" stroke="#8F1D1D" strokeWidth="1.25" strokeDasharray="4 3" />
          <text x="788" y="60" fill="#8F1D1D" fontSize="10.5" fontFamily="sans-serif">Exit policy</text>
          <text x="788" y="83" fill="#8F1D1D" fontSize="14" fontFamily="sans-serif" fontWeight="500">7-Day Purge</text>
          <text x="788" y="103" fill="#525866" fontSize="10.5" fontFamily="sans-serif">Auto or on request</text>
        </svg>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={cn("w-full", className)} aria-hidden="true">
      <svg viewBox="0 0 1200 32" className="h-auto w-full" fill="none">
        <path className="ledger-trace" d="M 0 16 L 1200 16" stroke="#C8C6BD" strokeWidth="1" />
        <path className="ledger-trace" d="M 0 16 L 560 16" stroke="#111827" strokeWidth="1.5" />
        <path className="ledger-trace" d="M 560 16 L 1200 16" stroke="#14532D" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
