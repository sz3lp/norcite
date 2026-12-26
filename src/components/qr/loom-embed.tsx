import Image from "next/image";
import { Play, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { LiquidGlassPill } from "@/components/ui/liquid-glass";
import { withBasePath } from "@/lib/utils";

interface LoomEmbedProps {
  firmName: string;
}

const chapters = [
  { time: "0:00", label: "Why 2 CFR 200 exceptions slip past fieldwork prep" },
  { time: "0:28", label: "Notice of Award PDF page-locked rule extraction" },
  { time: "0:55", label: "6-Tab Excel Remediation Workbook walkthrough" },
  { time: "1:18", label: "Running 1 anonymized test grant in 24 hours" },
];

export function LoomEmbed({ firmName }: LoomEmbedProps) {
  if (siteConfig.loomEmbedUrl.trim()) {
    return (
      <div className="overflow-hidden rounded-[2px] border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border bg-alabaster px-4 py-2.5 font-mono text-[11px] text-muted">
          <span>90-Second Technical Walkthrough</span>
          <span>Prepared for {firmName}</span>
        </div>
        <div className="relative aspect-video w-full bg-navy">
          <iframe
            src={siteConfig.loomEmbedUrl}
            title={`90-second Norcite walkthrough prepared for ${firmName}`}
            allow="fullscreen; picture-in-picture"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[2px] border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-alabaster px-4 py-2.5 font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5 text-navy">
          <Clock className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          90-Second Technical Walkthrough
        </span>
        <span>Placeholder · Set loomEmbedUrl in src/config/site.ts</span>
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="relative min-h-[220px] overflow-hidden bg-navy lg:col-span-7">
          <Image
            src={withBasePath("/images/hero-glass-corridor.jpg")}
            alt="Office corridor preview"
            fill
            className="object-cover opacity-55"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.35)_0%,rgba(15,23,42,0.72)_100%)]"
          />
          <div className="relative z-10 flex h-full min-h-[220px] flex-col items-start justify-between p-5 sm:p-6">
            <LiquidGlassPill dotColor="navy">1:30 Executive Briefing</LiquidGlassPill>
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[2px] border border-surface/40 bg-surface/15 text-surface backdrop-blur-sm">
                <Play className="h-5 w-5 fill-current" aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif text-[20px] leading-tight text-surface">
                  Redacted Binder Walkthrough
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-300">
                  Prepared for {firmName}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="divide-y divide-border p-5 lg:col-span-5">
          <p className="pb-3 font-mono text-[10px] font-medium text-muted">
            BRIEFING AGENDA (90 SECONDS)
          </p>
          {chapters.map((ch) => (
            <div key={ch.time} className="flex items-baseline gap-3 py-2.5">
              <span className="shrink-0 font-mono text-[11px] font-medium text-navy font-tabular">
                {ch.time}
              </span>
              <span className="text-[13px] text-slate">{ch.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
