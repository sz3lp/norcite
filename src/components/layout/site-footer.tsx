import Link from "next/link";
import { siteConfig } from "@/config/site";
import { NorciteMark } from "@/components/brand/norcite-logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-800 bg-navy text-slate-200">
      <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-slate-800 pb-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-3.5">
              <NorciteMark size={30} dark />
              <p className="text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-surface">
                {siteConfig.brandName}
              </p>
            </div>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-slate-300">
              Deterministic 2 CFR Part 200 pre-audit review and independent compliance QA for regional CPA firms and nonprofit finance teams.
            </p>
            <div className="mt-5 space-y-1 text-[13px] text-slate-300">
              {siteConfig.streetAddress && <p>{siteConfig.streetAddress}</p>}
              <p>{siteConfig.officeAddress}</p>
              {siteConfig.phoneNumber && <p>{siteConfig.phoneNumber}</p>}
            </div>
            {(siteConfig.principalName || siteConfig.linkedInUrl) && (
              <div className="mt-4 flex flex-wrap items-center gap-4 text-[13px] text-slate-300">
                {siteConfig.principalName && (
                  <span>
                    {siteConfig.principalName}
                    {siteConfig.principalRole ? `, ${siteConfig.principalRole}` : ""}
                  </span>
                )}
                {siteConfig.linkedInUrl && (
                  <a
                    href={siteConfig.linkedInUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-surface"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            <div>
              <h3 className="text-[12px] font-medium text-slate-400">Practice</h3>
              <ul className="mt-3.5 space-y-2.5 text-[14px]">
                <li>
                  <Link href="/#methodology" className="text-slate-200 transition-colors hover:text-surface">
                    Methodology
                  </Link>
                </li>
                <li>
                  <Link href="/#sample" className="text-slate-200 transition-colors hover:text-surface">
                    Sample output
                  </Link>
                </li>
                <li>
                  <Link href="/#engagements" className="text-slate-200 transition-colors hover:text-surface">
                    Engagements
                  </Link>
                </li>
                <li>
                  <Link href="/security" className="text-slate-200 transition-colors hover:text-surface">
                    Data governance
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium text-slate-400">Contact</h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px]">
                <li>
                  <a
                    href={`mailto:${siteConfig.intakeEmail}`}
                    className="break-all text-slate-200 transition-colors hover:text-surface"
                  >
                    {siteConfig.intakeEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.billingEmail}`}
                    className="break-all text-slate-200 transition-colors hover:text-surface"
                  >
                    {siteConfig.billingEmail}
                  </a>
                </li>
                <li className="pt-1 text-slate-400">{siteConfig.intakeWindow}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <p className="max-w-4xl text-[12px] leading-relaxed text-slate-300">
            {siteConfig.legalDisclaimer}
          </p>
          <p className="text-[12px] text-slate-400">
            {`© ${year} ${siteConfig.brandName}. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  );
}
