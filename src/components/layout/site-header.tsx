"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navigationLinks, siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { NorciteLockup } from "@/components/brand/norcite-logo";

export function BrandWordmark({ dark = false }: { dark?: boolean }) {
  return <NorciteLockup dark={dark} markSize={20} />;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="no-print sticky top-0 z-50 w-full border-b border-border/80 bg-alabaster/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center rounded-[2px] py-1"
          aria-label={`${siteConfig.brandName} home`}
        >
          <BrandWordmark />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-slate transition-colors duration-150 hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink
            href="/#intake"
            variant="primary"
            size="sm"
            className="hidden font-sans text-[13px] tracking-normal sm:inline-flex"
          >
            Request sample scan
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-border-strong bg-surface text-navy md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface px-5 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-border">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[14px] font-medium text-navy"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4">
            <ButtonLink
              href="/#intake"
              variant="primary"
              size="md"
              onClick={() => setMenuOpen(false)}
              className="w-full font-sans tracking-normal"
            >
              Request sample scan
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
