# Deploying Norcite to Vercel (Under 5 Minutes)

## 1. Update Your Business Variables (`src/config/site.ts`)
Before deploying Wave 1, open `src/config/site.ts` and fill in:
- `brandName`: Legal/operating brand name (default: `"Norcite"`)
- `domain`: Custom domain pointed to Vercel (default: `"norcite.com"`)
- `intakeEmail` / `billingEmail`: Routing aliases matching your domain
- `officeAddress`: Bellevue / Seattle virtual office address matching your FedEx return label
- `q1SlotsRemaining`: Remaining white-label CPA firm capacity slots (default: `2`)
- `loomEmbedUrl`: 90-second walkthrough Loom embed URL (e.g., `https://www.loom.com/embed/...`)
- `calendlyUrl`: Your 12:00–1:00 PM PST Calendly scheduling URL
- `riveCursorSrc`: Optional path under `public/rive/` for a custom Rive `.riv` cursor animation

## 2. Configure Instant QR Scan & Intake Alerts (`ALERT_WEBHOOK_URL`)
Both `POST /api/track-scan` (triggered silently when a Managing Partner opens `/r/[slug]`) and `POST /api/intake` (triggered on form submission) forward clean structured payloads to `ALERT_WEBHOOK_URL`.

1. **Slack:** Create an Incoming Webhook in your Slack workspace API settings and copy the `https://hooks.slack.com/services/...` URL.
2. **Discord:** Channel Settings → Integrations → Webhooks → New Webhook → Copy Webhook URL.
3. **Make / Zapier:** Create a Custom Webhook trigger and paste its URL.

The API routes detect Discord (`discord.com/api/webhooks`), Slack (`hooks.slack.com`), or generic JSON webhooks automatically.

## 3. Deploy to Vercel
```bash
cd grantos-web
npm install
npm run build
```

Push `grantos-web/` to a dedicated GitHub repository, import it into Vercel, and add these Environment Variables in **Project Settings → Environment Variables**:
- `ALERT_WEBHOOK_URL` — Required for live Slack/Discord/Make phone notifications on QR scans and intake requests.
- `INTAKE_WEBHOOK_URL` — *(Optional)* Separate webhook endpoint exclusively for intake form submissions; falls back to `ALERT_WEBHOOK_URL`.

Click **Deploy**, then attach your domain in **Settings → Domains**.

## 4. Sync FedEx Waves from Python (`targets.json`)
Your Python pipeline (`cpa_aggregator.py` / `dossier_generator.py`) can overwrite `src/data/targets.json` directly before each mailing wave:

```json
{
  "pacific-audit-group": {
    "firmName": "Pacific Regional Audit LLP",
    "recipientFirstName": "David",
    "singleAuditCount": 34,
    "totalFederalSpend": "$148.2M",
    "priorFindingsCount": 11,
    "cycleDeadline": "March 31, 2027"
  }
}
```

Print QR codes pointing to `https://<your-domain>/r/<slug>`. Commit and push `src/data/targets.json` to trigger an automatic Vercel redeploy for every firm in the batch.

## 5. Verification Routes
- `/` — Institutional homepage + interactive sample binder + Bklit chart exporter
- `/r/pacific-audit-group` — Personalized FedEx QR demo route
- `/r/preview` — Clean generic fallback route for unknown slugs
- `/security` — Data governance, deterministic architecture, and AICPA non-attest policy
