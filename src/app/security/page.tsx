import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock, Trash2, Scale, Check, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShaderPaperBg } from "@/components/effects/shader-paper-bg";
import { SvgLedgerDraw } from "@/components/effects/svg-ledger-draw";
import { ButtonLink } from "@/components/ui/button";
import { PrintSummaryButton } from "@/components/security/print-summary-button";

export const metadata: Metadata = {
  title: `Security and Data Governance | ${siteConfig.brandName}`,
  description:
    "How Norcite handles anonymized General Ledger CSVs, Zero Data Retention API isolation, 7-day deletion, and AICPA non-attest boundaries.",
};

const requiredVsExcluded = [
  {
    item: "Notice of Award (NOA) PDF",
    status: "Required",
    detail: "Used to anchor grant period, approved budget categories, and special terms verbatim.",
  },
  {
    item: "Anonymized General Ledger CSV",
    status: "Required",
    detail: "Date, account code, amount, vendor ID, and memo fields exported from QuickBooks, Sage, or NetSuite.",
  },
  {
    item: "Employee SSNs or payroll PII",
    status: "Excluded",
    detail: "Do not include. Aggregate or pseudonymize employee names before export.",
  },
  {
    item: "Donor names, bank accounts, or ERP logins",
    status: "Excluded",
    detail: "Never requested. We do not connect directly to live accounting environments.",
  },
];

export default function SecurityPage() {
  return (
    <div className="relative min-h-screen text-navy">
      <ShaderPaperBg />
      <SiteHeader />

      <main>
        <section className="border-b border-border/80 py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="rounded-[2px] border border-border bg-surface/95 p-7 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <h1 className="text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.025em] text-navy">
                    Security built for CPA firm confidentiality and AICPA independence.
                  </h1>
                  <p className="mt-4 text-[16px] leading-[1.6] text-slate">
                    A concise technical reference covering required inputs, Zero Data Retention API boundaries, automatic 7-day deletion, and non-attest positioning.
                  </p>
                </div>
                <PrintSummaryButton />
              </div>

              <div className="mt-10 grid gap-6 border-t border-border pt-7 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { icon: Lock, title: "Zero Data Retention", sub: "API boundary excludes training and logs" },
                  { icon: ShieldCheck, title: "No PII required", sub: "Anonymized GL CSVs and NOA PDFs only" },
                  { icon: Trash2, title: "7-day auto-purge", sub: "Immediate deletion upon written request" },
                  { icon: Scale, title: "Non-attest provider", sub: "No CPA opinion or audit conflict" },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div key={card.title}>
                      <Icon className="h-4 w-4 text-verified" aria-hidden="true" />
                      <p className="mt-2.5 text-[14px] font-medium text-navy">{card.title}</p>
                      <p className="mt-1 text-[13px] text-slate">{card.sub}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.65rem,2.5vw,2.2rem)] font-medium leading-tight tracking-[-0.02em] text-navy">
                Execution boundary between award parsing and ledger checks
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-slate">
                Award terms are parsed inside a Zero Data Retention API boundary and locked to exact PDF page numbers and quoted text. Every calculation covering date bounds, $10,000 equipment thresholds, 10%+ category variances, Subpart E rules, $30,000 FFATA checks, and SEFA tie-outs then executes inside reproducible Python code.
              </p>
            </div>

            <div className="mt-10 rounded-[2px] border border-border bg-alabaster p-5 sm:p-8">
              <SvgLedgerDraw variant="governance" />
            </div>
          </div>
        </section>

        <section className="border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.65rem,2.5vw,2.2rem)] font-medium leading-tight tracking-[-0.02em] text-navy">
                Required inputs and excluded fields
              </h2>
            </div>

            <div className="mt-8 overflow-x-auto rounded-[2px] border border-border bg-surface">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-alabaster">
                    <th className="px-5 py-3 text-[12px] font-medium text-muted">
                      Artifact or field class
                    </th>
                    <th className="px-5 py-3 text-[12px] font-medium text-muted">
                      Posture
                    </th>
                    <th className="px-5 py-3 text-[12px] font-medium text-muted">
                      Handling note
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[13px]">
                  {requiredVsExcluded.map((row) => (
                    <tr key={row.item}>
                      <td className="px-5 py-4 font-medium text-navy">{row.item}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[11px] font-medium ${
                            row.status === "Required"
                              ? "border-verified-border bg-verified-bg text-verified"
                              : "border-border-strong bg-stone text-slate"
                          }`}
                        >
                          {row.status === "Required" ? (
                            <Check className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <X className="h-3 w-3" aria-hidden="true" />
                          )}
                          {row.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <article className="rounded-[2px] border border-border bg-alabaster p-7 sm:p-8 lg:col-span-6">
                <h2 className="text-[22px] font-medium tracking-[-0.015em] text-navy">
                  Retention and 7-day purge schedule
                </h2>
                <ul className="mt-5 space-y-3.5 text-[14px] leading-relaxed text-slate">
                  <li className="border-l-2 border-navy pl-4">
                    <strong className="font-medium text-navy">Encrypted intake transfer:</strong>{" "}
                    Client files are never uploaded through public web forms or stored on local web disks. Our team issues a one-time encrypted drop link per engagement.
                  </li>
                  <li className="border-l-2 border-navy pl-4">
                    <strong className="font-medium text-navy">7-calendar-day cap:</strong>{" "}
                    All source PDFs, CSV exports, and intermediate exception tables are deleted within 7 calendar days after binder delivery.
                  </li>
                  <li className="border-l-2 border-verified pl-4">
                    <strong className="font-medium text-navy">On-demand deletion:</strong>{" "}
                    Email{" "}
                    <a
                      href={`mailto:${siteConfig.intakeEmail}`}
                      className="font-mono text-[12px] text-navy underline underline-offset-2"
                    >
                      {siteConfig.intakeEmail}
                    </a>{" "}
                    for immediate destruction confirmation right after downloading your binder.
                  </li>
                </ul>
              </article>

              <article className="rounded-[2px] bg-navy p-7 text-surface sm:p-8 lg:col-span-6">
                <h2 className="text-[22px] font-medium tracking-[-0.015em] text-surface">
                  Non-attest and independence statement
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-slate-200">
                  {siteConfig.legalDisclaimer}
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-slate-300">
                  Management of the auditee or the engaging CPA firm retains full responsibility for accounting judgments, reclassification entries, SEFA assertions, and final Single Audit opinion procedures. QA review is delivered strictly as non-attest pre-audit verification support to maintain firm independence under AICPA standards.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink
                    href="/#intake"
                    variant="sand"
                    size="md"
                    className="font-sans tracking-normal"
                  >
                    Request sample scan
                  </ButtonLink>
                  <Link
                    href="/"
                    className="inline-flex h-11 items-center px-3 text-[13px] text-slate-300 underline underline-offset-4 hover:text-surface"
                  >
                    Return to overview
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
