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
      "Upload anonymized client GL CSVs and NOA PDFs through a one-time drop link",
      "Deterministic Python engine tests 100% of rows against locked award clauses",
      "Independent specialist completes QA review before binder delivery in 48 hours",
    ],
    deliverable: "White-label exception register, verbatim NOA citations, and 6-tab PBC workbook ready for your workpaper binder.",
    trackValue: "White-Label CPA Firm Capacity",
  },
  {
    id: "fractional",
    label: "Fractional CFO Groups",
    focus: "Standardizing audit readiness across a multi-client federally funded portfolio.",
    outcome:
      "Deliver repeatable pre-audit binders across every nonprofit client without adding annual software seats or manual review overhead.",
    workflow: [
      "Submit client exports across QuickBooks, Sage Intacct, and NetSuite in batches",
      "Screen for 10%+ budget drift, $10,000 equipment thresholds, and $30,000 FFATA gaps",
      "Hand controllers clear reclassification journal entries before external auditors arrive",
    ],
    deliverable: "Per-entity readiness memo, budget variance schedule, and proposed adjusting journal entries.",
    trackValue: "Fractional CFO Wholesale Partner",
  },
  {
    id: "nonprofit",
    label: "Nonprofit CFOs",
    focus: "Avoiding public Single Audit findings and protecting ongoing federal funding.",
    outcome:
      "Identify and correct unallowable costs, out-of-period charges, and SEFA mismatches before external fieldwork begins.",
    workflow: [
      "Send your active Notice of Award PDF and anonymized General Ledger CSV",
      "Receive a full-population check across every award rule and compliance threshold",
      "Resolve flagged items internally and document remediation for your audit committee",
    ],
    deliverable: "Executive risk summary, draft adjusting entries, and board-ready remediation checklist.",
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
    <section className="border-t border-border bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="text-[clamp(1.75rem,2.8vw,2.35rem)] font-medium leading-[1.12] tracking-[-0.025em] text-navy">
            Built for three distinct audit stakeholders.
          </h2>
          <p className="max-w-md text-[14px] text-slate">
            Select your role to see the exact workflow, risk focus, and pre-audit deliverable.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select your role"
          className="mt-10 flex flex-wrap gap-6 border-b border-border"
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
                  "btn-press relative pb-3.5 text-[14px] font-medium transition-colors",
                  isSelected ? "text-navy" : "text-muted hover:text-navy"
                )}
              >
                {persona.label}
                {isSelected && (
                  <motion.span
                    layoutId="buyer-selector-rule"
                    transition={{ type: "spring", stiffness: 400, damping: 38, mass: 0.8 }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-navy"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-8 min-h-[220px]">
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
                <p className="text-[12px] font-medium text-muted">Primary priority</p>
                <p className="mt-1.5 text-[14px] font-medium text-navy">{current.focus}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-slate">{current.outcome}</p>
                <div className="mt-6">
                  <Button
                    variant="outline"
                    size="md"
                    onClick={handleCta}
                    className="font-sans tracking-normal"
                  >
                    <span className="inline-flex items-center gap-2">
                      Request sample for {current.label}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Button>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6 lg:col-start-7">
                <ul className="space-y-3 border-l border-border pl-6 text-[14px] text-slate">
                  {current.workflow.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-4">
                  <p className="text-[12px] font-medium text-muted">Deliverable received</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-navy">
                    {current.deliverable}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
