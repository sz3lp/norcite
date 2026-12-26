"use client";

import * as React from "react";
import { Check, Lock, ShieldCheck, Trash2 } from "lucide-react";
import Link from "next/link";
import { engagementModels } from "@/data/sample-data";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { IntakeForm } from "@/components/sections/intake-form";

export function EngagementsAndIntake() {
  const [selectedTrack, setSelectedTrack] = React.useState("24-Hr Anonymized Sample Scan");

  const handleSelectTrack = (track: string) => {
    setSelectedTrack(track);
    const el = document.getElementById("intake");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section id="engagements" className="scroll-mt-20 bg-surface py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-[clamp(1.85rem,3vw,2.55rem)] font-medium leading-[1.1] tracking-[-0.025em] text-navy lg:col-span-6">
              Engagement structures built around Single Audit volume.
            </h2>
            <p className="text-[14px] leading-relaxed text-slate lg:col-span-5 lg:col-start-8">
              Fixed per-award pricing with no annual seat minimums. Every relationship begins with a complimentary 24-hour diagnostic on one anonymized award.
            </p>
          </div>

          {/* Deliberately asymmetric layout: featured row above two side-by-side rows */}
          <div className="mt-12 space-y-6">
            <article className="grid gap-8 rounded-[2px] bg-navy p-7 text-surface sm:p-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-[13px] text-slate-300">{engagementModels[0].audience}</p>
                <h3 className="mt-2 text-[26px] font-medium leading-tight tracking-[-0.02em] text-surface">
                  {engagementModels[0].title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-slate-300">
                  {engagementModels[0].summary}
                </p>
                <div className="mt-7">
                  <Button
                    variant="sand"
                    size="md"
                    onClick={() => handleSelectTrack(engagementModels[0].trackValue)}
                    className="font-sans tracking-normal"
                  >
                    {engagementModels[0].ctaLabel}
                  </Button>
                </div>
              </div>
              <ul className="space-y-3 border-t border-slate-700 pt-6 text-[14px] text-slate-200 lg:col-span-6 lg:col-start-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {engagementModels[0].deliverables.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>

            <div className="grid gap-6 md:grid-cols-12">
              {engagementModels.slice(1).map((model, idx) => (
                <article
                  key={model.id}
                  className={`flex flex-col justify-between rounded-[2px] border border-border bg-alabaster p-7 sm:p-8 ${
                    idx === 0 ? "md:col-span-7" : "md:col-span-5"
                  }`}
                >
                  <div>
                    <p className="text-[13px] text-muted">{model.audience}</p>
                    <h3 className="mt-2 text-[22px] font-medium leading-snug tracking-[-0.015em] text-navy">
                      {model.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-slate">
                      {model.summary}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-[13px] text-slate">
                      {model.deliverables.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7">
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => handleSelectTrack(model.trackValue)}
                      className="font-sans tracking-normal"
                    >
                      {model.ctaLabel}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6 text-[13px] text-slate">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <span className="inline-flex items-center gap-2">
                <Lock className="h-4 w-4 text-verified" aria-hidden="true" />
                Zero Data Retention API
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-verified" aria-hidden="true" />
                Anonymized GL only
              </span>
              <span className="inline-flex items-center gap-2">
                <Trash2 className="h-4 w-4 text-verified" aria-hidden="true" />
                7-day deletion schedule
              </span>
            </div>
            <Link
              href="/security"
              className="font-medium text-navy underline decoration-border-strong underline-offset-4 hover:decoration-navy"
            >
              Read security architecture
            </Link>
          </div>
        </div>
      </section>

      <section id="intake" className="scroll-mt-20 border-t border-border bg-alabaster py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(1.85rem,3vw,2.45rem)] font-medium leading-[1.1] tracking-[-0.025em] text-navy">
                Request a complimentary sample scan on one anonymized award.
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-slate">
                We return an exception register, citation-locked finding cards, and a remediation outline within 24 hours so your team can review output quality before fieldwork.
              </p>

              <dl className="mt-8 space-y-4 border-t border-border pt-6 text-[13px]">
                <div>
                  <dt className="text-muted">Intake desk</dt>
                  <dd className="mt-0.5 font-mono text-[12px] text-navy">{siteConfig.intakeEmail}</dd>
                </div>
                <div>
                  <dt className="text-muted">Billing</dt>
                  <dd className="mt-0.5 font-mono text-[12px] text-navy">{siteConfig.billingEmail}</dd>
                </div>
                <div>
                  <dt className="text-muted">Office</dt>
                  <dd className="mt-0.5 text-navy">
                    {siteConfig.streetAddress ? `${siteConfig.streetAddress}, ` : ""}
                    {siteConfig.officeAddress}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Scheduling</dt>
                  <dd className="mt-0.5 text-slate">{siteConfig.intakeWindow}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <IntakeForm defaultTrack={selectedTrack} sourceSlug="homepage" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
