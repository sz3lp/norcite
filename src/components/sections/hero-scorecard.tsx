"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

/**
 * Forensic string-and-pins artifact board:
 * Connects a verbatim Notice of Award PDF clause with a tensioned cobalt
 * citation thread directly to its flagged General Ledger row and Python rule.
 */
export function HeroScorecard() {
  const wrapRef = React.useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 24, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 24, mass: 0.4 });

  const noaX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const noaY = useTransform(springY, [-0.5, 0.5], [-6, 6]);
  const glX = useTransform(springX, [-0.5, 0.5], [7, -7]);
  const glY = useTransform(springY, [-0.5, 0.5], [5, -5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative"
    >
      {/* Tensioned cobalt string & pin connecting NOA quote -> GL row -> Rule output */}
      <svg
        viewBox="0 0 680 390"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
      >
        <path
          d="M 278 136 C 325 138, 345 110, 392 146"
          stroke="#2563EB"
          strokeWidth="2"
        />
        <path
          d="M 526 228 C 510 264, 480 270, 444 282"
          stroke="#991B1B"
          strokeWidth="1.75"
          strokeDasharray="5 4"
        />
        {/* Index pins */}
        <circle cx="278" cy="136" r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="392" cy="146" r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="526" cy="228" r="4.5" fill="#991B1B" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>

      <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
        {/* Left pinned paper: Notice of Award PDF excerpt */}
        <motion.div
          style={{ x: noaX, y: noaY }}
          className="relative z-10 border border-border-strong bg-surface p-5 shadow-[0_18px_40px_-24px_rgba(11,19,32,0.28)] lg:col-span-6 lg:-rotate-[1deg]"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-navy/15 pb-2.5">
            <span className="font-mono text-[11px] font-medium text-navy">
              NOA_HHS_93XXX.pdf
            </span>
            <span className="font-mono text-[10px] text-muted">p. 7, Term 14(b)</span>
          </div>
          <p className="mt-3.5 text-[13px] leading-[1.6] text-slate">
            Tangible personal property with a useful life exceeding one year and{" "}
            <mark className="bg-cobalt-soft px-1 py-0.5 text-navy underline decoration-cobalt decoration-2 underline-offset-2">
              per-unit cost &ge; $10,000
            </mark>{" "}
            must be capitalized and pre-approved under Equipment.
          </p>
          <div className="mt-4 flex items-center justify-between text-[11px]">
            <span className="font-mono font-medium text-cobalt">Quoted verbatim</span>
            <span className="font-mono text-muted">Locked</span>
          </div>
        </motion.div>

        {/* Right pinned slip: Offset slightly lower for forensic asymmetry */}
        <motion.div
          style={{ x: glX, y: glY }}
          className="relative z-10 border border-border-strong bg-surface p-5 shadow-[0_22px_44px_-24px_rgba(11,19,32,0.3)] lg:col-span-6 lg:mt-10 lg:rotate-[0.9deg]"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-navy/15 pb-2.5">
            <span className="font-mono text-[11px] font-medium text-navy">
              GL_Export_FY26.csv
            </span>
            <span className="font-mono text-[10px] text-muted">Row 2,148</span>
          </div>
          <dl className="mt-3.5 space-y-1.5 font-mono text-[11.5px]">
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Txn ID</dt>
              <dd className="text-navy">GL-2026-08419</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Account</dt>
              <dd className="text-navy">5410-FED-SUPP</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Amount</dt>
              <dd className="font-semibold text-exception font-tabular">$12,400.00</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Memo</dt>
              <dd className="truncate text-slate">Lab Spectrometer</dd>
            </div>
          </dl>
        </motion.div>
      </div>

      {/* Bottom dark carbon Python check output with angled forensic ink stamp */}
      <div className="relative z-10 mt-5 border-l-4 border-cobalt bg-navy px-5 py-4 text-slate-200 sm:px-6 sm:py-5 lg:ml-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/80 pb-3">
          <span className="font-mono text-[11.5px] text-slate-300">
            rule_equipment_threshold.py
          </span>
          <span className="stamp-mark text-red-400">EXCEPTION · §200.313</span>
        </div>
        <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="space-y-1 font-mono text-[11.5px] leading-relaxed">
            <p className="text-slate-300">
              unit_cost(<span className="text-surface">12400</span>) &ge; threshold(
              <span className="text-surface">10000</span>) and acct =={" "}
              <span className="text-amber-200">&quot;Supplies&quot;</span>
            </p>
            <p className="text-emerald-300">
              Draft JE: Dr 1640 Fixed Asset / Cr 5410 Fed Supplies
            </p>
          </div>
          <p className="shrink-0 font-mono text-[22px] font-semibold text-surface font-tabular">
            $12,400
          </p>
        </div>
      </div>
    </div>
  );
}
