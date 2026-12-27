"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PersonaSpec {
  id: string;
  label: string;
  focus: string;
  outcome: string;
  workflow: string[];
  deliverable: string;
  trackValue: string;
}

const personas: PersonaSpec[] = [
  {
    id: "cpa",
    label: "Regional CPA Firms",
    focus: "Seasonal staffing bottlenecks, peer-review defensibility, and AICPA independence.",
    outcome:
      "Absorb 15 to 75 Single Audits ahead of March 31, June 30, and September 30 deadlines without hiring seasonal senior managers.",
    workflow: [
      "Drop anonymized client GL CSVs and NOA PDFs through a one-time encrypted link",
      "Python tests 100% of rows against locked award clauses",
      "Independent Single Audit specialist completes QA review before 48-hour handoff",
    ],
    deliverable:
      "White-label exception register, verbatim NOA page citations, and 6-tab PBC workbook ready for your workpaper binder.",
    trackValue: "White-Label CPA Firm Capacity",
  },
  {
    id: "fractional",
    label: "Fractional CFO Groups",
    focus: "Consistent audit readiness across federally funded client rosters.",
    outcome:
      "Deliver repeatable pre-audit binders across clients without annual software seats or extra senior review hours.",
    workflow: [
      "Send exports from QuickBooks, Sage Intacct, and NetSuite in batches",
      "Screen for 10%+ budget drift, $10,000 equipment thresholds, and $30,000 FFATA gaps",
      "Give controllers draft adjusting journal entries before auditors arrive",
    ],
    deliverable:
      "Per-entity readiness memo, budget variance schedule, and proposed reclassification entries.",
    trackValue: "Fractional CFO Wholesale Partner",
  },
  {
    id: "nonprofit",
    label: "Nonprofit CFOs",
    focus: "Avoiding public Single Audit findings and protecting federal funding.",
    outcome:
      "Find unallowable costs, out-of-period charges, and SEFA mismatches while there is still time to fix the ledger.",
    workflow: [
      "Send your active Notice of Award PDF and anonymized General Ledger CSV",
      "Every rule and compliance threshold is checked across the full ledger",
      "Document remediation for your audit committee before external fieldwork starts",
    ],
    deliverable:
      "Risk summary memo, draft adjusting entries, and remediation checklist.",
    trackValue: "Single-Entity Pre-Audit Readiness Sprint",
  },
];

export function BuyerSelector() {
  const [activeId, setActiveId] = React.useState<string>("cpa");
  const current = personas.find((p) => p.id === activeId) ?? personas[0];

  const handleCta = () => {
    const select = document.querySelector<HTMLSelectElement>('select[id^="intake-track-"]');
    if (select) {
      select.value = current.trackValue;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    document.getElementById("intake")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="diag-top bg-navy pb-24 text-slate-200 lg:pb-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-surface">
            How it fits your firm.
          </h2>
          <div
            role="tablist"
            aria-label="Select your role"
            className="flex flex-nowrap gap-5 overflow-x-auto border-b border-slate-700 sm:gap-6"
          >
            {personas.map((persona) => {
              const isSelected = persona.id === activeId;
              return (
                <button
                  key={persona.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(persona.id)}
                  className={cn(
                    "btn-press relative shrink-0 whitespace-nowrap pb-3 text-[13.5px] font-medium transition-colors sm:text-[14px]",
                    isSelected ? "text-surface" : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {persona.label}
                  {isSelected && (
                    <motion.span
                      layoutId="buyer-selector-rule"
                      transition={{ type: "spring", stiffness: 400, damping: 38, mass: 0.8 }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-cobalt"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 min-h-[210px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="grid gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="text-[14px] font-medium text-blue-300">{current.focus}</p>
                <p className="mt-4 text-[16px] leading-relaxed text-slate-200">
                  {current.outcome}
                </p>
                <div className="mt-7">
                  <Button
                    variant="sand"
                    size="md"
                    onClick={handleCta}
                    className="w-full whitespace-normal text-center font-sans tracking-normal sm:w-auto sm:whitespace-nowrap"
                  >
                    <span className="inline-flex items-center gap-2">
                      Request sample for {current.label}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Button>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6 lg:col-start-7">
                <ul className="space-y-3 border-l-2 border-cobalt pl-6 text-[14px] text-slate-200">
                  {current.workflow.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-slate-700 pt-4 text-[14px] leading-relaxed text-slate-300">
                  <span className="font-medium text-surface">Deliverable: </span>
                  {current.deliverable}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
