"use client";

import * as React from "react";

interface TrackScanBeaconProps {
  slug: string;
  firmName: string;
}

/**
 * Fires once per browser session on /r/[slug] mount to notify the team
 * via ALERT_WEBHOOK_URL without blocking page rendering.
 */
export function TrackScanBeacon({ slug, firmName }: TrackScanBeaconProps) {
  React.useEffect(() => {
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") return;
    const dedupeKey = `norcite_scan_${slug}`;
    try {
      if (sessionStorage.getItem(dedupeKey)) return;
      sessionStorage.setItem(dedupeKey, "1");
    } catch {
      // sessionStorage may be restricted in private iOS Safari contexts; proceed cleanly
    }

    fetch("/api/track-scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        firmName,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    }).catch(() => {
      // Never break QR page UX if webhook/network is unreachable
    });
  }, [slug, firmName]);

  return null;
}
