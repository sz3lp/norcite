"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Lock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IntakeFormProps {
  defaultFirmName?: string;
  defaultTrack?: string;
  sourceSlug?: string;
  compact?: boolean;
}

const trackOptions = [
  "24-Hr Anonymized Sample Scan",
  "White-Label CPA Firm Capacity",
  "Fractional CFO Wholesale Partner",
  "Single-Entity Pre-Audit Readiness Sprint",
];

const volumeOptions = [
  "1–5 Single Audits",
  "6–15 Single Audits",
  "15–40 Single Audits",
  "40–75+ Single Audits",
];

export function IntakeForm({
  defaultFirmName = "",
  defaultTrack = "24-Hr Anonymized Sample Scan",
  sourceSlug = "homepage",
  compact = false,
}: IntakeFormProps) {
  const [fullName, setFullName] = React.useState("");
  const [workEmail, setWorkEmail] = React.useState("");
  const [firmName, setFirmName] = React.useState(defaultFirmName);
  const [engagementTrack, setEngagementTrack] = React.useState(defaultTrack);
  const [singleAuditVolume, setSingleAuditVolume] = React.useState("15–40 Single Audits");
  const [requestSecureDropLink, setRequestSecureDropLink] = React.useState(true);
  const [notes, setNotes] = React.useState("");
  const [companyWebsite, setCompanyWebsite] = React.useState(""); // honeypot

  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = React.useState("");
  const [result, setResult] = React.useState<{
    referenceId: string;
    message: string;
    deliveryMode: string;
  } | null>(null);

  React.useEffect(() => {
    setEngagementTrack(defaultTrack);
  }, [defaultTrack]);

  React.useEffect(() => {
    if (defaultFirmName && !firmName) setFirmName(defaultFirmName);
  }, [defaultFirmName, firmName]);

  const showVolumeField =
    engagementTrack === "White-Label CPA Firm Capacity" ||
    engagementTrack === "Fractional CFO Wholesale Partner";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setErrorMsg("");

    // Static GitHub Pages fallback (no server runtime for /api/intake)
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
      const cleanName = fullName.trim();
      const cleanEmail = workEmail.trim();
      const cleanFirm = firmName.trim();
      if (cleanName.length < 2) {
        setStatus("error");
        setErrorMsg("Please enter your full name.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setStatus("error");
        setErrorMsg("Please enter a valid work email address.");
        return;
      }
      if (cleanFirm.length < 2) {
        setStatus("error");
        setErrorMsg("Please enter your firm or organization name.");
        return;
      }
      const subject = encodeURIComponent(`Norcite Intake: ${cleanFirm} (${engagementTrack})`);
      const body = encodeURIComponent(
        `Name: ${cleanName}\nWork Email: ${cleanEmail}\nFirm: ${cleanFirm}\nTrack: ${engagementTrack}\nQ1 Volume: ${
          showVolumeField ? singleAuditVolume : "1 award (single-entity / sample)"
        }\nSecure Drop Link Requested: ${requestSecureDropLink ? "Yes" : "No"}\n\nNotes:\n${
          notes || "None"
        }`
      );
      window.location.href = `mailto:intake@norcite.com?subject=${subject}&body=${body}`;
      setResult({
        referenceId: "EMAIL-DRAFT",
        deliveryMode: "static_mailto",
        message:
          "Your email client has been opened with a pre-filled request to intake@norcite.com. You can also write directly to request a one-time encrypted drop link.",
      });
      setStatus("success");
      return;
    }

    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          workEmail,
          firmName,
          engagementTrack,
          singleAuditVolume: showVolumeField ? singleAuditVolume : "1 award (single-entity / sample)",
          requestSecureDropLink,
          notes,
          sourceSlug,
          companyWebsite,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please verify the required fields and try again.");
        return;
      }

      setResult({
        referenceId: data.referenceId,
        message: data.message,
        deliveryMode: data.deliveryMode,
      });
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Network interruption while submitting intake. Your inputs are saved; please retry.");
    }
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-[2px] border border-border bg-surface p-5 sm:p-8">
      <AnimatePresence mode="wait">
        {status === "success" && result ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 py-4"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-verified-border bg-verified-bg text-verified">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-medium text-verified">
                INTAKE LOGGED · REF {result.referenceId}
              </p>
              <h3 className="mt-1 font-serif text-[24px] font-normal text-navy">
                Request received.
              </h3>
              <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-slate">
                {result.message}
              </p>
            </div>
            <div className="border-t border-border pt-4 font-mono text-[11px] text-muted">
              No sensitive client files were transmitted through this browser form.
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setStatus("idle");
                setResult(null);
              }}
            >
              Submit Another Request
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* Honeypot */}
            <input
              type="text"
              name="companyWebsite"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
              <div>
                <label
                  htmlFor={`intake-name-${sourceSlug}`}
                  className="block font-mono text-[11px] font-medium text-navy"
                >
                  Full Name *
                </label>
                <input
                  id={`intake-name-${sourceSlug}`}
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 h-10 w-full rounded-[2px] border border-border-strong bg-surface px-3 text-[14px] text-navy placeholder:text-slate-400 focus:border-navy"
                />
              </div>
              <div>
                <label
                  htmlFor={`intake-email-${sourceSlug}`}
                  className="block text-[12px] font-medium text-navy"
                >
                  Work email *
                </label>
                <input
                  id={`intake-email-${sourceSlug}`}
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="name@yourfirm.com"
                  className="mt-1.5 h-10 w-full rounded-[2px] border border-border-strong bg-surface px-3 text-[14px] text-navy placeholder:text-slate-400 focus:border-navy"
                />
              </div>
            </div>

            <div className={cn("grid gap-4", !compact && showVolumeField && "sm:grid-cols-2")}>
              <div>
                <label
                  htmlFor={`intake-firm-${sourceSlug}`}
                  className="block text-[12px] font-medium text-navy"
                >
                  Firm or organization *
                </label>
                <input
                  id={`intake-firm-${sourceSlug}`}
                  type="text"
                  required
                  value={firmName}
                  onChange={(e) => setFirmName(e.target.value)}
                  placeholder="Firm or organization name"
                  className="mt-1.5 h-10 w-full rounded-[2px] border border-border-strong bg-surface px-3 text-[14px] text-navy placeholder:text-slate-400 focus:border-navy"
                />
              </div>
              {showVolumeField && (
                <div>
                  <label
                    htmlFor={`intake-vol-${sourceSlug}`}
                    className="block text-[12px] font-medium text-navy"
                  >
                    Approx. Single Audits in Q1
                  </label>
                  <select
                    id={`intake-vol-${sourceSlug}`}
                    value={singleAuditVolume}
                    onChange={(e) => setSingleAuditVolume(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-[2px] border border-border-strong bg-surface px-3 text-[14px] text-navy focus:border-navy"
                  >
                    {volumeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {!compact && (
              <div>
                <label
                  htmlFor={`intake-track-${sourceSlug}`}
                  className="block font-mono text-[11px] font-medium text-navy"
                >
                  Engagement Track
                </label>
                <select
                  id={`intake-track-${sourceSlug}`}
                  value={engagementTrack}
                  onChange={(e) => setEngagementTrack(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[2px] border border-border-strong bg-surface px-3 text-[14px] text-navy focus:border-navy"
                >
                  {trackOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {!compact && (
              <div>
                <label
                  htmlFor={`intake-notes-${sourceSlug}`}
                  className="block font-mono text-[11px] font-medium text-navy"
                >
                  Context (Optional)
                </label>
                <textarea
                  id={`intake-notes-${sourceSlug}`}
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Target filing deadline (March 31 / June 30 / Sept 30) or ERP export format (QuickBooks, Sage Intacct, NetSuite)."
                  className="mt-1.5 w-full rounded-[2px] border border-border-strong bg-surface p-3 text-[14px] text-navy placeholder:text-slate-400 focus:border-navy"
                />
              </div>
            )}

            <label className="flex cursor-pointer items-start gap-2.5 rounded-[2px] border border-border bg-alabaster px-3.5 py-3 text-[12px] leading-relaxed text-slate">
              <input
                type="checkbox"
                checked={requestSecureDropLink}
                onChange={(e) => setRequestSecureDropLink(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded-[2px] border-border-strong accent-navy"
              />
              <span>
                Email a one-time encrypted drop link for 1 anonymized Notice of Award PDF and GL CSV.{" "}
                <span className="text-muted">
                  (We never accept client ledger CSVs via unsecured web forms.)
                </span>
              </span>
            </label>

            {status === "error" && errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[2px] border border-exception-border bg-exception-bg px-3.5 py-2.5 text-[13px] text-exception"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Button
                type="submit"
                variant="primary"
                size="md"
                withRule
                disabled={status === "submitting"}
                className="w-full whitespace-normal text-center font-sans tracking-normal sm:w-auto sm:whitespace-nowrap"
              >
                {status === "submitting" ? "Submitting request..." : "Request secure drop link"}
              </Button>
              <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Fixed per-award pricing, no annual seat minimums
              </span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
