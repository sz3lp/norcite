import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

interface IntakePayload {
  fullName?: string;
  workEmail?: string;
  firmName?: string;
  engagementTrack?: string;
  singleAuditVolume?: string;
  requestSecureDropLink?: boolean;
  notes?: string;
  sourceSlug?: string;
  companyWebsite?: string; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatWebhookBody(url: string, summary: string, fields: Record<string, string>) {
  if (url.includes("discord.com/api/webhooks")) {
    return {
      content: summary,
      embeds: [
        {
          title: "Norcite 24-Hr Sample / Intake Request",
          color: 0x14532d,
          fields: Object.entries(fields).map(([name, value]) => ({
            name,
            value: value || "—",
            inline: name !== "Notes",
          })),
        },
      ],
    };
  }
  if (url.includes("hooks.slack.com")) {
    return { text: `${summary}\n${Object.entries(fields).map(([k, v]) => `• ${k}: ${v}`).join("\n")}` };
  }
  return {
    event: "intake_submission",
    ...fields,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as IntakePayload;

    // Quietly succeed on bot honeypot hits
    if (body.companyWebsite && String(body.companyWebsite).trim().length > 0) {
      return NextResponse.json({ ok: true, referenceId: "NOR-IGNORED", deliveryMode: "filtered" });
    }

    const fullName = String(body.fullName || "").trim().slice(0, 120);
    const workEmail = String(body.workEmail || "").trim().toLowerCase().slice(0, 160);
    const firmName = String(body.firmName || "").trim().slice(0, 160);
    const engagementTrack = String(body.engagementTrack || "24-Hr Anonymized Sample Scan")
      .trim()
      .slice(0, 100);
    const singleAuditVolume = String(body.singleAuditVolume || "Not specified")
      .trim()
      .slice(0, 60);
    const requestSecureDropLink = Boolean(body.requestSecureDropLink ?? true);
    const notes = String(body.notes || "").trim().slice(0, 1000);
    const sourceSlug = String(body.sourceSlug || "homepage").trim().slice(0, 80);

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, field: "fullName", error: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(workEmail)) {
      return NextResponse.json(
        { ok: false, field: "workEmail", error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }
    if (firmName.length < 2) {
      return NextResponse.json(
        { ok: false, field: "firmName", error: "Please enter your firm or organization name." },
        { status: 400 }
      );
    }

    const referenceId = `NOR-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const timestamp = new Date().toISOString();

    const webhookUrl = (process.env.INTAKE_WEBHOOK_URL || process.env.ALERT_WEBHOOK_URL || "").trim();

    console.info(
      "[intake]",
      JSON.stringify({
        referenceId,
        timestamp,
        firmName,
        workEmail,
        engagementTrack,
        singleAuditVolume,
        requestSecureDropLink,
        sourceSlug,
        webhookConfigured: Boolean(webhookUrl),
      })
    );

    let webhookSent = false;
    if (webhookUrl) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5000);
        const summary = `New Norcite Intake [${referenceId}] — ${firmName} (${engagementTrack})`;
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            formatWebhookBody(webhookUrl, summary, {
              Reference: referenceId,
              Name: fullName,
              Email: workEmail,
              Firm: firmName,
              Track: engagementTrack,
              "Q1 Volume": singleAuditVolume,
              "Secure Drop-Link": requestSecureDropLink ? "Requested" : "Not requested",
              Source: sourceSlug,
              Notes: notes || "None provided",
              Submitted: timestamp,
            })
          ),
          signal: controller.signal,
        });
        clearTimeout(timer);
        webhookSent = res.ok;
      } catch (err) {
        console.warn("[intake] webhook forward error:", err instanceof Error ? err.message : "error");
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      deliveryMode: webhookSent ? "live_webhook" : "logged_preview",
      message: requestSecureDropLink
        ? "Intake received. Our technical team will issue a one-time encrypted drop link to your work email for one anonymized NOA PDF and GL CSV."
        : "Intake received. Our advisory team will follow up with scheduling options during the 12:00–1:00 PM PST window.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process intake submission. Please try again." },
      { status: 400 }
    );
  }
}
