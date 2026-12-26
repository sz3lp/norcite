"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { FileText, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { BubbleStreamCanvas } from "@/components/effects/bubble-stream";
import { SvgLedgerDraw } from "@/components/effects/svg-ledger-draw";
import { NorciteMark } from "@/components/brand/norcite-logo";
import { withBasePath } from "@/lib/utils";

const reasons = [
  {
    title: "Citation-locked award parsing",
    body: "Every rule extracted from a Notice of Award PDF is anchored to exact page numbers and verbatim text before deterministic Python checks run against the General Ledger.",
  },
  {
    title: "Built around March 31, June 30, and September 30 deadlines",
    body: "Reduces 40 to 80 hours of manual GL-to-NOA cross-checking per client ahead of Federal Audit Clearinghouse filings without hiring seasonal senior managers.",
  },
  {
    title: "Independent QA review prior to handoff",
    body: "Every paid remediation binder goes through a Single Audit compliance specialist before delivery, separated cleanly from attest opinion work under AICPA rules.",
  },
];

export function DeterministicPipeline() {
  const visualRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section id="methodology" className="scroll-mt-20 py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Asymmetric open lead + hairline rows */}
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.85rem,3vw,2.55rem)] font-medium leading-[1.1] tracking-[-0.025em] text-navy">
              Separate rule extraction from transaction testing.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate">
              We flag out-of-period expenditures, Subpart E unallowables, 10%+ budget drift, $10,000 equipment misclassifications, $30,000 FFATA subaward gaps, and SEFA-to-GL breaks before fieldwork begins.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border lg:col-span-6 lg:col-start-7">
            {reasons.map((item) => (
              <div key={item.title} className="py-6 first:pt-5 last:pb-5">
                <h3 className="text-[17px] font-medium tracking-[-0.01em] text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-slate">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll-scrubbed divider */}
        <div className="mt-16">
          <SvgLedgerDraw variant="pipeline" />
        </div>
      </div>

      {/* Containerless full-bleed architectural image + live bubble stream into open GrantOS engine */}
      <div
        ref={visualRef}
        className="relative mt-6 w-full overflow-hidden py-24 sm:py-28 lg:py-36"
      >
        {/* Heavy editorial photograph blending straight into the reactive background */}
        <motion.div style={{ y: imageY }} className="absolute -inset-y-12 inset-x-0">
          <Image
            src={withBasePath("/images/policy-ledger-desk.jpg")}
            alt="Audit binders on conference table"
            fill
            className="object-cover object-center opacity-55"
            sizes="100vw"
          />
        </motion.div>
        {/* Feathered edge masks so image dissolves directly into page canvas with zero container box */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(245,245,243,0.96)_0%,rgba(245,245,243,0.38)_28%,rgba(245,245,243,0.38)_72%,rgba(245,245,243,0.96)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(245,245,243,0.82)_0%,rgba(245,245,243,0.18)_32%,rgba(245,245,243,0.18)_68%,rgba(245,245,243,0.82)_100%)]"
        />

        {/* Live containerless bubble stream sweeping directly into the engine */}
        <div className="pointer-events-auto absolute inset-0 z-10 hidden md:block">
          <BubbleStreamCanvas />
        </div>

        {/* Pure open typographic nodes floating on the canvas (zero card boxes or borders) */}
        <div className="pointer-events-none relative z-20 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 md:grid-cols-12 md:gap-6">
            {/* Left inputs floating freely */}
            <div className="space-y-10 md:col-span-3 md:space-y-20">
              <div className="flex items-start gap-3">
                <FileText className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                <div>
                  <p className="text-[15px] font-medium tracking-[-0.01em] text-navy">
                    Notice of Award PDF
                  </p>
                  <p className="mt-0.5 text-[13px] text-slate">
                    Dates, caps, special terms
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileSpreadsheet className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                <div>
                  <p className="text-[15px] font-medium tracking-[-0.01em] text-navy">
                    General Ledger CSV
                  </p>
                  <p className="mt-0.5 text-[13px] text-slate">
                    QuickBooks, Sage, NetSuite
                  </p>
                </div>
              </div>
            </div>

            {/* Center large Norcite mark floating openly inside the bubble stream */}
            <div className="flex flex-col items-center py-4 text-center md:col-span-6">
              <NorciteMark size={84} aria-label="Norcite" />
              <p className="mx-auto mt-4 max-w-sm text-[14px] leading-relaxed text-slate">
                Citation-locked Python checks aligned with the November 27 OMB Compliance Supplement.
              </p>
            </div>

            {/* Right outputs floating freely */}
            <div className="space-y-10 md:col-span-3 md:space-y-20 md:text-right">
              <div className="flex items-start gap-3 md:flex-row-reverse">
                <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                <div>
                  <p className="text-[15px] font-medium tracking-[-0.01em] text-navy">
                    Pre-Audit Binder
                  </p>
                  <p className="mt-0.5 text-[13px] text-verified">
                    QA-reviewed in 48 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:flex-row-reverse">
                <FileSpreadsheet className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                <div>
                  <p className="text-[15px] font-medium tracking-[-0.01em] text-navy">
                    6-Tab Workbook
                  </p>
                  <p className="mt-0.5 text-[13px] text-slate">
                    FFATA, SEFA, PBC list
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
