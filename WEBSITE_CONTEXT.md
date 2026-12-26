# Project Context: Institutional Website & FedEx QR Funnel for GrantOS

This file preserves the original specification governing `grantos-web`.
See `DESIGN.md` for visual tokens and tool mappings (`KokonutUI`, `React Bits`, `Bklit`, `Limora`-style editorial photography, `Anime.js`, `Motion`, `Rive`, and `Magic UI`).
See `DEPLOY.md` for Vercel deployment, `ALERT_WEBHOOK_URL` setup, and Python `targets.json` export workflow.

## Key Routes
- `/` — Institutional homepage + interactive redacted sample binder + Bklit-style WebM/PNG chart exporter + Magic UI Globe & Animated Beam + Zero Data Retention showcase + FAQ + 24-Hr diagnostic intake form.
- `/r/[slug]` — Personalized FedEx QR landing page reading from `src/data/targets.json` (demo routes: `/r/pacific-audit-group`, `/r/rainier-cpas-llp`, `/r/cascade-nonprofit-advisors`, fallback: `/r/preview`), silently firing `POST /api/track-scan`.
- `/security` — Data governance, deterministic Python vs. ZDR API extraction boundary, 7-day purge policy, and AICPA non-attest positioning.

## API Endpoints
- `POST /api/track-scan` — Logs QR scan metadata and forwards instant Slack/Discord/Make notifications to `ALERT_WEBHOOK_URL`.
- `POST /api/intake` — Validates diagnostic intake submissions, blocks bots via honeypot, never stores client CSVs on disk, and forwards payloads to `INTAKE_WEBHOOK_URL` or `ALERT_WEBHOOK_URL`.
