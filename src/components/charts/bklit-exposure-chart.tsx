"use client";

import * as React from "react";
import { motion } from "motion/react";
import { budgetVarianceData, exposureBreakdownData } from "@/data/sample-data";
import { cn, formatCurrency } from "@/lib/utils";

type ChartMode = "exposure" | "variance";

/**
 * Pure declarative animated chart component.
 * Avoids third-party measurement portals (no orphaned DOM text nodes)
 * and removes unnecessary video export gimmicks.
 */
export function ExposureChart() {
  const [mode, setMode] = React.useState<ChartMode>("exposure");
  const [hoveredKey, setHoveredKey] = React.useState<string | null>(null);

  const maxExposure = Math.max(...exposureBreakdownData.map((d) => d.amount));
  const maxBudget = Math.max(
    ...budgetVarianceData.flatMap((d) => [d.budget, d.actual])
  );

  return (
    <div className="rounded-[2px] border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="text-[15px] font-medium text-navy">
            {mode === "exposure"
              ? "Questioned-cost exposure by rule"
              : "Approved budget vs. actual spend"}
          </p>
          <p className="mt-0.5 text-[12px] text-muted">
            {mode === "exposure"
              ? "Composite sample across 34 flagged transactions"
              : "Lines exceeding 10% variance are highlighted"}
          </p>
        </div>

        <div className="inline-flex rounded-[2px] border border-border bg-alabaster p-0.5">
          <button
            type="button"
            onClick={() => setMode("exposure")}
            className={cn(
              "btn-press rounded-[2px] px-3 py-1.5 text-[12px] font-medium",
              mode === "exposure" ? "bg-surface text-navy shadow-sm" : "text-muted hover:text-navy"
            )}
          >
            Exception mix
          </button>
          <button
            type="button"
            onClick={() => setMode("variance")}
            className={cn(
              "btn-press rounded-[2px] px-3 py-1.5 text-[12px] font-medium",
              mode === "variance" ? "bg-surface text-navy shadow-sm" : "text-muted hover:text-navy"
            )}
          >
            Budget drift
          </button>
        </div>
      </div>

      {mode === "exposure" ? (
        <div className="mt-5 space-y-4">
          {exposureBreakdownData.map((row, idx) => {
            const pct = (row.amount / maxExposure) * 100;
            const isActive = hoveredKey === row.citation;
            return (
              <div
                key={row.citation}
                onMouseEnter={() => setHoveredKey(row.citation)}
                onMouseLeave={() => setHoveredKey(null)}
                className={cn(
                  "rounded-[2px] px-2 py-1.5 transition-colors",
                  isActive ? "bg-alabaster" : "bg-transparent"
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-medium text-navy">{row.rule}</span>
                    <span className="font-mono text-[11px] text-muted">{row.citation}</span>
                  </div>
                  <div className="flex items-baseline gap-3 font-mono text-[12px] font-tabular">
                    <span className="text-muted">{row.transactions} txns</span>
                    <span
                      className={cn(
                        "font-semibold",
                        row.severity === "Critical" ? "text-exception" : "text-navy"
                      )}
                    >
                      {formatCurrency(row.amount)}
                    </span>
                  </div>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-[1px] bg-stone">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: [0.2, 0, 0, 1],
                    }}
                    style={{ width: `${pct}%`, transformOrigin: "left" }}
                    className={cn(
                      "h-full rounded-[1px]",
                      row.severity === "Critical"
                        ? "bg-exception"
                        : row.severity === "High"
                        ? "bg-navy"
                        : "bg-[#6b7280]"
                    )}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {budgetVarianceData.map((row, idx) => {
            const budgetH = Math.round((row.budget / maxBudget) * 140);
            const actualH = Math.round((row.actual / maxBudget) * 140);
            return (
              <div
                key={row.category}
                onMouseEnter={() => setHoveredKey(row.category)}
                onMouseLeave={() => setHoveredKey(null)}
                className="flex flex-col items-center rounded-[2px] border border-transparent p-2 transition-colors hover:border-border hover:bg-alabaster/70"
              >
                <p
                  className={cn(
                    "font-mono text-[11px] font-medium font-tabular",
                    row.flagged ? "text-exception" : "text-verified"
                  )}
                >
                  {row.variancePct > 0 ? `+${row.variancePct}%` : `${row.variancePct}%`}
                </p>
                <div className="mt-2 flex h-[148px] items-end gap-2">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.2, 0, 0, 1] }}
                    style={{ height: budgetH, transformOrigin: "bottom" }}
                    title={`Approved: ${formatCurrency(row.budget)}`}
                    className="w-5 rounded-t-[1px] bg-border-strong"
                  />
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.45, delay: idx * 0.04 + 0.08, ease: [0.2, 0, 0, 1] }}
                    style={{ height: actualH, transformOrigin: "bottom" }}
                    title={`Actual: ${formatCurrency(row.actual)}`}
                    className={cn(
                      "w-5 rounded-t-[1px]",
                      row.flagged ? "bg-exception" : "bg-navy"
                    )}
                  />
                </div>
                <p className="mt-2.5 text-[12px] font-medium text-navy">{row.category}</p>
                <p className="font-mono text-[10px] text-muted font-tabular">
                  {formatCurrency(row.actual, true)}
                </p>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-border pt-3.5 text-[12px] text-muted">
        {mode === "exposure" ? (
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[1px] bg-exception" aria-hidden="true" />
              Critical
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[1px] bg-navy" aria-hidden="true" />
              High
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[1px] bg-[#6b7280]" aria-hidden="true" />
              Review
            </span>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[1px] bg-border-strong" aria-hidden="true" />
              Approved budget
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[1px] bg-navy" aria-hidden="true" />
              Actual under 10%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[1px] bg-exception" aria-hidden="true" />
              10%+ drift
            </span>
          </>
        )}
      </div>
    </div>
  );
}
