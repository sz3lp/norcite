import { withBasePath } from "@/lib/utils";

export function WalkthroughVideoSection() {
  return (
    <section
      id="walkthrough"
      aria-label="Norcite 60-second walkthrough video"
      className="border-t border-border bg-alabaster py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.75rem,2.7vw,2.35rem)] font-medium leading-[1.12] tracking-[-0.025em] text-navy">
              One-minute walkthrough
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-slate">
              See a single Notice of Award clause traced straight to a flagged General Ledger line, evaluated in Python, and delivered in the 6-tab Excel workpaper.
            </p>
          </div>
          <p className="shrink-0 text-[12px] text-muted">
            Audio narration · 1080p
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-[2px] border border-border-strong bg-surface">
          <video
            src={withBasePath("/video/norcite-walkthrough.mp4")}
            poster={withBasePath("/video/norcite-walkthrough-poster.jpg")}
            controls
            preload="metadata"
            playsInline
            className="aspect-video w-full bg-alabaster object-cover"
          >
            Your browser does not support embedded MP4 video playback.
          </video>
        </div>
      </div>
    </section>
  );
}
