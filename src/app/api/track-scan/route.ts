import { NextRequest, NextResponse } from "next/server";
import { safeSlug } from "@/lib/utils";

interface TrackScanPayload {
  slug?: string;
  firmName?: string;
  timestamp?: string;
  referrer?: string;
}

function formatWebhookBody(url: string, text: string, meta: Record<string, string>) {
  if (url.includes("discord.com/api/webhooks")) {
    return {
      content: text,
      embeds: [
        {
          title: "Norcite FedEx QR Scan",
          color: 0x0f172a,
          fields: Object.entries(meta).map(([name, value]) => ({
            name,
            value: value || "—",
            inline: true,
          })),
        },
      ],
    };
  }
  if (url.includes("hooks.slack.com")) {
    return { text };
  }
  return {
    event: "qr_scan",
    ...meta,
  };
}

export async function POST(req: NextRequest) {
  try {
    const raw = (await req.json()) as TrackScanPayload;
    const slug = safeSlug(raw.slug || "preview") || "preview";
    const firmName = String(raw.firmName || "Executive Packet Recipient").slice(0, 140);
    const timestamp = String(raw.timestamp || new Date().toISOString()).slice(0, 64);
    const userAgent = String(req.headers.get("user-agent") || "unknown").slice(0, 260);
    const forwardedFor = req.headers.get("x-forwarded-for");
    const region =
      req.headers.get("x-vercel-ip-city") ||
      req.headers.get("x-vercel-ip-country-region") ||
      "unspecified";

    const webhookUrl = process.env.ALERT_WEBHOOK_URL?.trim();
    const logEntry = {
      event: "norcite_qr_scan",
      slug,
      firmName,
      timestamp,
      region,
      userAgent,
      ipPrefix: forwardedFor ? forwardedFor.split(",")[0]?.trim() : "local",
      webhookConfigured: Boolean(webhookUrl),
    };

    console.info("[track-scan]", JSON.stringify(logEntry));

    let webhookSent = false;
    if (webhookUrl) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4000);
        const message = `FedEx QR Scan: ${firmName} (/r/${slug}) at ${timestamp} — ${region}`;
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            formatWebhookBody(webhookUrl, message, {
              Firm: firmName,
              Slug: `/r/${slug}`,
              Timestamp: timestamp,
              Region: region,
              Device: userAgent.slice(0, 100),
            })
          ),
          signal: controller.signal,
        });
        clearTimeout(timer);
        webhookSent = res.ok;
      } catch (err) {
        console.warn("[track-scan] webhook forward skipped:", err instanceof Error ? err.message : "error");
      }
    }

    return NextResponse.json({
      ok: true,
      slug,
      webhookSent,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid scan payload" }, { status: 400 });
  }
}
