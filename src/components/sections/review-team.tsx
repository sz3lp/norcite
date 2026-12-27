import { ShieldCheck, Cpu, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

const caseMetrics = [
  { label: "GL lines tested", value: "4,182" },
  { label: "Manual hours saved (est.)", value: "54 hrs" },
  { label: "Questioned costs caught pre-fieldwork", value: "$42,850" },
];

export function ReviewTeamSection() {
  const hasNamedReviewers = siteConfig.reviewers.length > 0;

  return (
    <section className="border-b border-border bg-alabaster py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Poster-scale composite walkthrough numbers */}
        <div className="border-b border-navy/15 pb-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-navy lg:col-span-5">
              One redacted two-award ledger.
            </h2>
            <p className="text-[14px] leading-relaxed text-slate lg:col-span-6 lg:col-start-7">
              Full-population testing surfaced two Subpart E and capitalization exceptions ($12,400 equipment misclassification and $3,250 unallowable catering), eight out-of-period entries, and seven $30,000 FFATA reporting gaps before external fieldwork started.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {caseMetrics.map((m, idx) => (
              <div
                key={m.label}
                className={`border-t-2 pt-5 ${
                  idx === 2 ? "border-exception" : idx === 1 ? "border-cobalt" : "border-navy"
                }`}
              >
                <p
                  className={`font-mono text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-none tracking-[-0.03em] font-tabular ${
                    idx === 2 ? "text-exception" : "text-navy"
                  }`}
                >
                  {m.value}
                </p>
                <p className="mt-2 text-[13px] text-slate">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Who reviews your binders */}
        <div className="pt-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(1.75rem,2.7vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-navy">
                Who reviews your binders
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-slate">
                Deterministic Python checks run first. An independent Single Audit compliance specialist reviews the output before release.
              </p>
            </div>

            <div className="lg:col-span-7">
              {hasNamedReviewers ? (
                <div className="grid gap-5 sm:grid-cols-2">
                  {siteConfig.reviewers.map((person) => (
                    <article
                      key={person.name}
                      className="border border-border bg-surface p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[16px] font-medium text-navy">
                            {person.name}
                            {person.credentials ? `, ${person.credentials}` : ""}
                          </p>
                          <p className="mt-0.5 text-[13px] text-muted">{person.role}</p>
                        </div>
                        {person.linkedInUrl && (
                          <a
                            href={person.linkedInUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${person.name} on LinkedIn`}
                            className="text-muted transition-colors hover:text-cobalt"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      <p className="mt-3 text-[13px] leading-relaxed text-slate">
                        {person.background}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-border border-y border-border">
                  <div className="flex items-start gap-4 py-5">
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                    <div>
                      <p className="text-[15px] font-medium text-navy">
                        Stage 1: Deterministic engineering pass
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate">
                        Locks Notice of Award clauses to exact PDF pages and runs full-population Python checks for period-of-performance, Subpart E, equipment thresholds, and FFATA obligations.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 py-5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                    <div>
                      <p className="text-[15px] font-medium text-navy">
                        Stage 2: Independent Single Audit CPA QA review
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate">
                        Reviews flagged exceptions, draft reclassification journal entries, and SEFA tie-outs as non-attest pre-audit support prior to release. Populate{" "}
                        <code className="bg-stone px-1 py-0.5 font-mono text-[11px] text-navy">
                          siteConfig.reviewers
                        </code>{" "}
                        in{" "}
                        <code className="bg-stone px-1 py-0.5 font-mono text-[11px] text-navy">
                          src/config/site.ts
                        </code>{" "}
                        to show named reviewers and LinkedIn links here.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
