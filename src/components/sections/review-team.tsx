import { ShieldCheck, Cpu, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

const caseMetrics = [
  { label: "GL lines tested", value: "4,182" },
  { label: "Estimated manual hours saved", value: "54 hrs" },
  { label: "Questioned costs caught pre-fieldwork", value: "$42,850" },
];

export function ReviewTeamSection() {
  const hasNamedReviewers = siteConfig.reviewers.length > 0;

  return (
    <section className="border-b border-border bg-alabaster py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Composite Case Study Band */}
        <div className="border-b border-border pb-14">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.75rem,2.7vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.025em] text-navy">
                Composite pre-audit walkthrough
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-slate">
                Before external fieldwork on a two-award nonprofit ledger, full-population testing surfaced two Subpart E / capitalization exceptions ($12,400 equipment misclassification and $3,250 unallowable catering), eight out-of-period entries, and seven $30,000 FFATA reporting gaps.
              </p>
            </div>
            <p className="shrink-0 text-[12px] text-muted">
              Redacted composite sample
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {caseMetrics.map((m) => (
              <div key={m.label} className="border-l border-border-strong pl-5">
                <p className="font-mono text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold text-navy font-tabular">
                  {m.value}
                </p>
                <p className="mt-1 text-[13px] text-slate">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Who Reviews Your Binders */}
        <div className="pt-14">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(1.75rem,2.7vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.025em] text-navy">
                Who reviews your binders
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-slate">
                Every paid remediation binder passes through a two-stage gate: deterministic Python verification followed by independent Single Audit compliance QA review prior to delivery.
              </p>
            </div>

            <div className="lg:col-span-7">
              {hasNamedReviewers ? (
                <div className="grid gap-5 sm:grid-cols-2">
                  {siteConfig.reviewers.map((person) => (
                    <article
                      key={person.name}
                      className="rounded-[2px] border border-border bg-surface p-6"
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
                            className="text-muted transition-colors hover:text-navy"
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
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                    <div>
                      <p className="text-[15px] font-medium text-navy">
                        Stage 1: Deterministic engineering pass
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate">
                        Verifies every extracted Notice of Award clause against exact PDF page citations and executes full-population Python ledger checks across period-of-performance, Subpart E, equipment thresholds, and FFATA obligations.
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
                        Reviews flagged exceptions, draft reclassification journal entries, and SEFA tie-outs strictly as non-attest pre-audit support prior to binder release. Add named CPA profiles, credentials, and LinkedIn URLs in{" "}
                        <code className="rounded-[2px] bg-stone px-1 py-0.5 font-mono text-[11px] text-navy">
                          src/config/site.ts
                        </code>{" "}
                        to display reviewer cards here.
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
