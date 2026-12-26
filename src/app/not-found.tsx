import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-alabaster text-navy">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-5 py-24">
        <div className="max-w-lg rounded-[2px] border border-border bg-surface p-8 text-center sm:p-10">
          <p className="font-mono text-[12px] text-muted">404</p>
          <h1 className="mt-2 text-[28px] font-medium tracking-[-0.02em] text-navy">
            Page not found
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-slate">
            If you scanned a packet QR code, check the URL slug or return to the overview page.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" variant="primary" size="md" className="font-sans tracking-normal">
              Return home
            </ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
