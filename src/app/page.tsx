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
      <ShaderPaperBg />
      <SiteHeader />

      <main>
        {/* Poster-scale hero over cobalt kinetic vector field */}
        <section className="relative overflow-hidden border-b border-border pb-20 pt-10 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
          <VectorTickField className="opacity-45 sm:opacity-100" />
          <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h1 className="text-[clamp(2.65rem,5.4vw,4.55rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-navy">
                  2 CFR 200.
                  <br />
                  Checked
                  <br />
                  <span className="text-cobalt">before</span>
                  <br />
                  fieldwork.
                </h1>
                <p className="mt-5 max-w-sm text-[15.5px] leading-[1.55] text-slate sm:mt-6 sm:text-[16px]">
                  Full-population GL-to-NOA testing and CPA-reviewed pre-audit binders delivered in 48 hours.
                </p>
                <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <ButtonLink
                    href="#intake"
                    variant="primary"
                    size="md"
                    className="w-full bg-cobalt border-cobalt hover:bg-cobalt-dark hover:border-cobalt-dark font-sans text-[14px] tracking-normal sm:w-auto"
                  >
                    Send one anonymized award
                  </ButtonLink>
                  <ButtonLink
                    href="#sample"
                    variant="outline"
                    size="md"
                    className="w-full bg-surface font-sans text-[14px] tracking-normal sm:w-auto"
                  >
                    Inspect output
                  </ButtonLink>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-muted sm:text-[11.5px]">
                  <span className="whitespace-nowrap">48-hour delivery</span>
                  <span aria-hidden="true">/</span>
                  <span className="whitespace-nowrap">7-day deletion</span>
                  <span aria-hidden="true">/</span>
                  <span className="whitespace-nowrap">Non-attest</span>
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
