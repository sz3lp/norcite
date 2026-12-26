import { Calendar, Clock, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";

interface CalendlyEmbedProps {
  firmName: string;
}

export function CalendlyEmbed({ firmName }: CalendlyEmbedProps) {
  if (siteConfig.calendlyUrl.trim()) {
    return (
      <div className="overflow-hidden rounded-[2px] border border-border bg-surface">
        <div className="border-b border-border bg-alabaster px-5 py-3">
          <p className="text-[12px] font-medium text-navy">
            {siteConfig.intakeWindow}
          </p>
        </div>
        <iframe
          src={siteConfig.calendlyUrl}
          title={`Schedule 15-minute intake call for ${firmName}`}
          className="h-[580px] w-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-[2px] border border-border bg-surface p-6 sm:p-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-[2px] border border-border-strong bg-alabaster px-3 py-1 font-mono text-[11px] font-medium text-navy">
          <Clock className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
          Q1 Intake Window
        </div>

        <h3 className="mt-4 font-serif text-[26px] font-normal leading-tight text-navy">
          Book a 15-Minute Technical Intake Call
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed text-slate">
          Speak directly with our Single Audit compliance &amp; engineering desk to review a sample binder for{" "}
          <span className="font-medium text-navy">{firmName}</span> and confirm white-label turnaround ahead of March 31.
        </p>

        <div className="mt-6 rounded-[2px] border border-border bg-alabaster p-4">
          <p className="text-[12px] font-medium text-navy">
            {siteConfig.intakeWindow}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
            {["Morning PT", "Midday PT", "Afternoon PT", "Late afternoon PT"].map((slot) => (
              <div
                key={slot}
                className="flex items-center gap-2 rounded-[2px] border border-border bg-surface px-3 py-2 text-slate"
              >
                <Calendar className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                {slot}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-muted">
            Add your Calendly link in <code>src/config/site.ts</code> to enable live scheduling.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
        <ButtonLink
          href={`mailto:${siteConfig.intakeEmail}?subject=${encodeURIComponent(
            `15-Minute Technical Intake Request - ${firmName}`
          )}`}
          variant="sand"
          size="md"
          className="w-full whitespace-normal text-center font-sans tracking-normal sm:w-auto sm:whitespace-nowrap"
        >
          Email to request a time
        </ButtonLink>
        <span className="inline-flex min-w-0 items-center gap-1.5 break-all font-mono text-[11px] text-muted">
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          {siteConfig.intakeEmail}
        </span>
      </div>
    </div>
  );
}
