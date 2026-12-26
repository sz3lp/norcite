import { coverageLedger } from "@/data/sample-data";
import { AuditCorridorGlobe } from "@/components/magicui/globe";

export function EcosystemFootprint() {
  return (
    <section className="relative overflow-hidden border-b border-border py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-6">
            <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.025em] text-navy">
              Works with the exports and guidance your firm already uses.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate">
              Export anonymized CSVs from your accounting package, submit them through a one-time encrypted link, and receive pre-audit schedules ready for senior review.
            </p>

            {/* Open hairline ledger floating directly on the reactive background */}
            <dl className="mt-10 divide-y divide-border border-y border-border">
              {coverageLedger.map((item) => (
                <div
                  key={item.heading}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <dt className="text-[14px] font-medium text-navy sm:col-span-4">
                    {item.heading}
                  </dt>
                  <dd className="text-[14px] leading-relaxed text-slate sm:col-span-8">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-muted">
              <span className="inline-flex items-center gap-1.5 text-navy">
                <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />
                Bellevue, Washington
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden="true" />
                FAC corridors: March 31, June 30, September 30
              </span>
            </div>
          </div>

          {/* Containerless oversized globe bleeding cleanly right on desktop */}
          <div className="relative lg:col-span-6 lg:-mr-44 xl:-mr-56">
            <AuditCorridorGlobe className="w-full max-w-[520px] lg:max-w-[740px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
