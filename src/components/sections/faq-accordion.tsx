"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { faqItems } from "@/data/sample-data";
import { ButtonLink } from "@/components/ui/button";

export function FaqAccordion() {
  const [openQuestion, setOpenQuestion] = React.useState<string>(faqItems[0].question);

  return (
    <section className="border-t border-border py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(1.75rem,2.6vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.025em] text-navy">
              Common questions
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-slate">
              Details on AICPA independence, deterministic Python checks, and data deletion schedules ahead of fieldwork.
            </p>
            <div className="mt-6">
              <ButtonLink
                href="/#intake"
                variant="sand"
                size="md"
                className="font-sans tracking-normal"
              >
                Request sample scan
              </ButtonLink>
            </div>
          </div>

          <div className="divide-y divide-border border-y border-border lg:col-span-7 lg:col-start-6">
            {faqItems.map((item) => {
              const isOpen = openQuestion === item.question;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQuestion(isOpen ? "" : item.question)}
                    className="btn-press flex w-full items-start justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[16px] font-medium leading-snug text-navy">
                      {item.question}
                    </span>
                    <span className="mt-0.5 shrink-0 text-muted">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-5 text-[14px] leading-relaxed text-slate">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
