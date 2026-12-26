import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, FileText } from "lucide-react";
import targetsJson from "@/data/targets.json";
import { defaultTargetFallback, type TargetFirm } from "@/data/sample-data";
import { siteConfig } from "@/config/site";
import { safeSlug } from "@/lib/utils";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShaderPaperBg } from "@/components/effects/shader-paper-bg";
import { TrackScanBeacon } from "@/components/qr/track-scan-beacon";
import { LoomEmbed } from "@/components/qr/loom-embed";
import { CalendlyEmbed } from "@/components/qr/calendly-embed";
import { IntakeForm } from "@/components/sections/intake-form";
import { ButtonLink } from "@/components/ui/button";

const targets = targetsJson as Record<string, TargetFirm>;

export function generateStaticParams() {
  const slugs = Array.from(new Set([...Object.keys(targets), "preview"]));
  return slugs.map((slug) => ({ slug }));
}

function resolveTarget(rawSlug: string): {
  slug: string;
  target: TargetFirm;
  isMatched: boolean;
} {
  const slug = safeSlug(rawSlug) || "preview";
  const matched = targets[slug];
  if (matched) {
    return { slug, target: matched, isMatched: true };
  }
  return { slug, target: defaultTargetFallback, isMatched: false };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { target } = resolveTarget(slug);
  return {
    title: `Single Audit Capacity Brief: ${target.firmName} | ${siteConfig.brandName}`,
    description: `Prepared pre-audit exposure brief and 24-hour anonymized sample request for ${target.firmName}.`,
    robots: { index: false, follow: false },
  };
}

export default async function PersonalizedQrPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const { slug, target, isMatched } = resolveTarget(rawSlug);
  const greeting = target.recipientFirstName
    ? `Prepared for ${target.recipientFirstName} and the audit leadership team at ${target.firmName}.`
    : `Prepared for the managing partner and Single Audit team at ${target.firmName}.`;

  return (
    <div className="relative min-h-screen pb-20 text-navy md:pb-0">
      <ShaderPaperBg />
      <TrackScanBeacon slug={slug} firmName={target.firmName} />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="border-b border-border/80 pb-12 pt-8 sm:pb-14 sm:pt-12">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-navy"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {siteConfig.brandName}
              </Link>
            </div>

            <div className="rounded-[2px] border border-border bg-surface/95 p-6 sm:p-8 lg:p-10">
              <h1 className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.025em] text-navy">
                Single Audit capacity brief for {target.firmName}
              </h1>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">
                {greeting} These figures mirror the public Federal Audit Clearinghouse (
                <code className="rounded-[2px] bg-alabaster px-1 py-0.5 font-mono text-[12px] text-navy">
                  api.fac.gov
                </code>
                ) snapshot included in your packet.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 lg:grid-cols-4">
                <div>
                  <p className="text-[12px] text-muted">Single Audits analyzed</p>
                  <p className="mt-1 font-mono text-[26px] font-semibold text-navy font-tabular sm:text-[30px]">
                    {target.singleAuditCount}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-muted">Federal exposure</p>
                  <p className="mt-1 font-mono text-[26px] font-semibold text-navy font-tabular sm:text-[30px]">
                    {target.totalFederalSpend}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-muted">Prior-year findings</p>
                  <p className="mt-1 font-mono text-[26px] font-semibold text-exception font-tabular sm:text-[30px]">
                    {target.priorFindingsCount}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-muted">Cycle deadline</p>
                  <p className="mt-1 font-mono text-[20px] font-semibold text-navy font-tabular sm:text-[23px]">
                    {target.cycleDeadline}
                  </p>
                </div>
              </div>

              {!isMatched && (
                <p className="mt-6 rounded-[2px] border border-border bg-alabaster px-3.5 py-2.5 text-[12px] text-muted">
                  Showing generic preview values for <code>/r/{slug}</code>. Add this slug to{" "}
                  <code>src/data/targets.json</code> to load firm-specific totals.
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-surface py-12 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <LoomEmbed firmName={target.firmName} />
          </div>
        </section>

        <section id="next-steps" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium leading-tight tracking-[-0.02em] text-navy">
                Next steps for your audit team
              </h2>
              <Link
                href="/security"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-verified underline decoration-verified/40 underline-offset-4 hover:decoration-verified"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Data retention and AICPA non-attest posture
              </Link>
            </div>

            <div className="grid items-stretch gap-6 lg:grid-cols-2">
              <div id="teaser-form" className="flex min-w-0 scroll-mt-24 flex-col">
                <div className="mb-3">
                  <p className="inline-flex items-center gap-2 text-[12px] font-medium text-verified">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    24-hour anonymized sample scan
                  </p>
                  <h3 className="mt-1 text-[22px] font-medium tracking-[-0.015em] text-navy">
                    Request a secure drop link
                  </h3>
                  <p className="mt-1 text-[14px] text-slate">
                    Submit your work email to receive a one-time encrypted upload link for 1 NOA PDF and 1 anonymized GL CSV.
                  </p>
                </div>
                <div className="min-w-0 flex-1">
                  <IntakeForm
                    defaultFirmName={isMatched ? target.firmName : ""}
                    defaultTrack="24-Hr Anonymized Sample Scan"
                    sourceSlug={`qr-${slug}`}
                    compact
                  />
                </div>
              </div>

              <div id="book-call" className="flex min-w-0 scroll-mt-24 flex-col">
                <div className="mb-3">
                  <p className="text-[12px] font-medium text-muted">Direct technical call</p>
                </div>
                <div className="min-w-0 flex-1">
                  <CalendlyEmbed firmName={target.firmName} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 p-3 md:hidden">
        <div className="flex items-center gap-2 rounded-[2px] border border-border-strong bg-surface/95 p-2 shadow-[0_-8px_24px_-12px_rgba(17,24,39,0.22)] backdrop-blur-lg">
          <ButtonLink href="#teaser-form" variant="primary" size="sm" className="flex-1 font-sans text-[12px] tracking-normal">
            Sample scan
          </ButtonLink>
          <ButtonLink href="#book-call" variant="sand" size="sm" className="flex-1 font-sans text-[12px] tracking-normal">
            Intake call
          </ButtonLink>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
