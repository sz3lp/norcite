"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";

/**
 * Product-artifact hero replacing generic stock hallway photography.
 * Visually links a highlighted Notice of Award PDF clause directly to a
 * flagged General Ledger row and its deterministic Python rule evaluation.
 */
export function HeroScorecard() {
  const wrapRef = React.useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 24, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 24, mass: 0.4 });

  const topCardX = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const topCardY = useTransform(springY, [-0.5, 0.5], [-5, 5]);
  const bottomCardX = useTransform(springX, [-0.5, 0.5], [6, -6]);
  const bottomCardY = useTransform(springY, [-0.5, 0.5], [5, -5]);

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
      className="space-y-3"
    >
      {/* Side-by-side Source Clause -> Flagged GL Row */}
      <motion.div
        style={{ x: topCardX, y: topCardY }}
        className="grid gap-3 sm:grid-cols-2"
      >
        {/* Left Artifact: Notice of Award PDF excerpt */}
        <div className="rounded-[2px] border border-border-strong bg-surface p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
            <span className="font-mono text-[11px] font-medium text-navy">
              NOA_HHS_93XXX.pdf
            </span>
            <span className="font-mono text-[10px] text-muted">p. 7, Term 14(b)</span>
          </div>
          <p className="mt-3 text-[12px] leading-[1.6] text-slate">
            All tangible personal property with a useful life exceeding one year and{" "}
            <mark className="rounded-[1px] bg-caution-bg px-1 py-0.5 text-navy ring-1 ring-caution-border">
              per-unit acquisition cost &ge; $10,000
            </mark>{" "}
            must be capitalized and pre-approved under the Equipment line.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-verified">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Citation locked verbatim
          </p>
        </div>

        {/* Right Artifact: Matched General Ledger CSV Row */}
        <div className="rounded-[2px] border border-border-strong bg-surface p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
            <span className="font-mono text-[11px] font-medium text-navy">
              GL_Export_FY26.csv
            </span>
            <span className="font-mono text-[10px] text-muted">Row 2,148</span>
          </div>
          <dl className="mt-3 space-y-1.5 font-mono text-[11px]">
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
          <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-exception">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            Misclassified in Supplies
          </p>
        </div>
      </motion.div>

      {/* Bottom Artifact: Deterministic Python Rule Evaluation */}
      <motion.div
        style={{ x: bottomCardX, y: bottomCardY }}
        className="rounded-[2px] bg-navy p-4 text-slate-200 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-2.5 font-mono text-[11px]">
          <span className="text-slate-300">rule_equipment_threshold.py</span>
          <span className="font-medium text-red-300">EXCEPTION · 2 CFR §200.313</span>
        </div>
        <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-1 font-mono text-[11.5px] leading-relaxed">
            <p className="text-slate-300">
              unit_cost(<span className="text-surface">12400.00</span>) &gt;= threshold(
              <span className="text-surface">10000.00</span>) and acct =={" "}
              <span className="text-amber-200">&quot;Supplies&quot;</span>
            </p>
            <p className="inline-flex items-center gap-1.5 text-emerald-300">
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
              Draft JE: Dr 1640 Fixed Asset / Cr 5410 Fed Supplies
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="font-mono text-[10px] text-slate-400">Questioned cost</p>
            <p className="font-mono text-[18px] font-semibold text-surface font-tabular">
              $12,400.00
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
