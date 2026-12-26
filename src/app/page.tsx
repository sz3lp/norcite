import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ButtonLink } from "@/components/ui/button";
import { ShaderPaperBg } from "@/components/effects/shader-paper-bg";
import { VectorTickField } from "@/components/effects/vector-tick-field";
import { HeroScorecard } from "@/components/sections/hero-scorecard";
import { DeterministicPipeline } from "@/components/sections/deterministic-pipeline";
import { BuyerSelector } from "@/components/sections/buyer-selector";
import { SampleBinder } from "@/components/sections/sample-binder";
import { WalkthroughVideoSection } from "@/components/sections/walkthrough-video";
import { ReviewTeamSection } from "@/components/sections/review-team";
import { ZeroRetentionShowcase } from "@/components/sections/zero-retention-showcase";
import { EcosystemFootprint } from "@/components/sections/ecosystem-footprint";
import { EngagementsAndIntake } from "@/components/sections/homepage-client";
import { FaqAccordion } from "@/components/sections/faq-accordion";

export default function HomePage() {
  return (
    <div className="relative min-h-screen text-navy">
      {/* Global scroll- and cursor-reactive WebGL alabaster/limestone canvas */}
      <ShaderPaperBg />
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden border-b border-border/80 pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
          <VectorTickField />
          <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h1 className="text-[clamp(2.35rem,4.1vw,3.65rem)] font-medium leading-[1.04] tracking-[-0.035em] text-navy">
                  Clear 2 CFR 200 questioned-cost exposure before fieldwork begins.
                </h1>
                <p className="mt-5 max-w-md text-[16px] leading-[1.55] text-slate">
                  Deterministic GL-to-NOA verification and CPA-reviewed pre-audit binders in 48 hours.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ButtonLink
                    href="#intake"
                    variant="primary"
                    size="md"
                    className="font-sans text-[14px] tracking-normal"
                  >
                    Request a sample scan
                  </ButtonLink>
                  <ButtonLink
                    href="#sample"
                    variant="sand"
                    size="md"
                    className="font-sans text-[14px] tracking-normal"
                  >
                    See redacted output
                  </ButtonLink>
                </div>

                {/* 3 scannable trust pills echoing Workiva rhythm */}
                <div className="mt-7 flex flex-wrap items-center gap-2 text-[12px] text-slate">
                  <span className="rounded-[2px] border border-border-strong bg-surface/85 px-2.5 py-1 font-medium text-navy">
                    48-Hr Turnaround
                  </span>
                  <span className="rounded-[2px] border border-border-strong bg-surface/85 px-2.5 py-1 font-medium text-navy">
                    Zero Data Retention (7-Day Purge)
                  </span>
                  <span className="rounded-[2px] border border-border-strong bg-surface/85 px-2.5 py-1 font-medium text-verified">
                    AICPA-Independent Non-Attest
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <HeroScorecard />
              </div>
            </div>
          </div>
        </section>

        <DeterministicPipeline />
        <BuyerSelector />
        <SampleBinder />
        <WalkthroughVideoSection />
        <ReviewTeamSection />
        <ZeroRetentionShowcase />
        <EcosystemFootprint />
        <EngagementsAndIntake />
        <FaqAccordion />
      </main>

      <SiteFooter />
    </div>
  );
}
