"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "motion/react";
import { LiquidGlassSurface } from "@/components/ui/liquid-glass";
import { ButtonLink } from "@/components/ui/button";
import { withBasePath } from "@/lib/utils";

const commitments = [
  {
    label: "SSNs or donor PII required",
    detail:
      "Send anonymized General Ledger CSVs and Notice of Award PDFs only. Strip employee Social Security numbers, donor rosters, and bank identifiers before export.",
  },
  {
    label: "Client rows retained after purge",
    detail:
      "Source documents and working tables are deleted within 7 calendar days of binder delivery, or immediately upon written request to our intake desk.",
  },
  {
    label: "External model training signal used",
    detail:
      "Clause extraction runs inside strict Zero Data Retention API boundaries. Client award terms and ledger records are never retained for model training.",
  },
] as const;

export function ZeroRetentionShowcase() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const current = commitments[activeIndex];

  return (
    <section
      ref={sectionRef}
      aria-label="Zero data retention commitments"
      className="relative bg-navy md:min-h-[210vh]"
    >
      <div className="relative overflow-hidden py-20 md:sticky md:top-0 md:flex md:h-screen md:items-center md:py-0">
        <motion.div style={{ scale: bgScale }} className="absolute inset-0">
          <Image
            src={withBasePath("/images/privacy-vault-glass.jpg")}
            alt="Frosted glass boardroom wall"
            fill
            className="object-cover object-center opacity-70"
            sizes="100vw"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(17,24,39,0.58)_0%,rgba(17,24,39,0.34)_52%,rgba(17,24,39,0.6)_100%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            {/* Left solid white anchor */}
            <div className="rounded-[2px] border border-border bg-surface p-7 sm:p-9 lg:col-span-5">
              <h2 className="text-[clamp(1.75rem,2.7vw,2.35rem)] font-medium leading-[1.12] tracking-[-0.025em] text-navy">
                We retain nothing beyond the engagement window.
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-slate">
                Built around CPA firm confidentiality obligations, Zero Data Retention API terms, encrypted transfer links, and strict separation between clause extraction and Python calculations.
              </p>
              <div className="mt-7">
                <ButtonLink
                  href="/security"
                  variant="sand"
                  size="md"
                  className="font-sans tracking-normal"
                >
                  Read security details
                </ButtonLink>
              </div>
            </div>

            {/* Right scroll-scrubbed liquid glass zero counter */}
            <LiquidGlassSurface
              tone="dark"
              interactive
              className="p-7 sm:p-10 lg:col-span-7"
            >
              <div className="flex items-center justify-between text-[12px] text-slate-300">
                <span>Scroll to review retention boundaries</span>
                <span className="font-mono text-[11px] font-tabular">
                  {activeIndex + 1} / {commitments.length}
                </span>
              </div>

              <div className="mt-8 min-h-[210px] sm:min-h-[230px]">
                <p className="text-[clamp(5.2rem,10vw,8.5rem)] font-normal leading-[0.88] tracking-[-0.05em] text-surface font-tabular">
                  0
                </p>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                    className="mt-4"
                  >
                    <p className="text-[22px] font-medium tracking-[-0.015em] text-surface sm:text-[26px]">
                      {current.label}
                    </p>
                    <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-slate-200">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Scroll-driven hairline progress track */}
              <div className="mt-6 h-px w-full bg-surface/25">
                <motion.div
                  style={{ scaleX: barScaleX, transformOrigin: "left" }}
                  className="h-full w-full bg-surface"
                />
              </div>

              {/* Mobile / quick-jump list */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3 md:hidden">
                {commitments.map((c, idx) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-[2px] border px-3 py-2 text-left text-[12px] transition-colors ${
                      idx === activeIndex
                        ? "border-surface/60 bg-surface/15 text-surface"
                        : "border-surface/20 text-slate-300"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </LiquidGlassSurface>
          </div>
        </div>
      </div>
    </section>
  );
}
