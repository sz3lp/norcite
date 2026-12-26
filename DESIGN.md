# DESIGN.md — GrantOS Advisory Group

## 1. Direction Card
- **Artifact Type:** Institutional Advisory Marketing Site + Personalized FedEx QR Intake Funnel (`/r/[slug]`) + Data Governance Spec (`/security`)
- **Audience & Primary Job:** Managing Partners & Audit Directors at regional CPA firms (15–75 Single Audits/year), boutique fractional nonprofit CFO firms, and nonprofit CFOs/Treasurers opening a physical FedEx 2Day Executive Packet. Pass a 10-second institutional credibility check and convert to either a 24-hour anonymized sample scan request or a 15-minute technical intake call.
- **One-Sentence Concept:** A Bellevue/Seattle federal compliance engineering room where archival cotton-rag audit binders meet surgical architectural drafting lines — quiet Big-4 gravitas inspired by `abliteration.ai`'s vertical tick-matrix knockout rhythm, reframed strictly in light institutional alabaster and deep slate navy.
- **Target Qualities:** Authoritative, deterministic, serene.
- **Anti-Qualities:** Startup-SaaS glossy, neon/purple dark-mode, breathless marketing hype.
- **Brand Essence (3 words):** Archival, Deterministic, Quiet.

## 2. Color Palette & Roles
| Role | Token | Hex | Contrast / Usage |
| --- | --- | --- | --- |
| Ground | `--color-alabaster` | `#F8F9FA` | Primary page canvas behind vertical tick-matrix |
| Surface | `--color-surface` | `#FFFFFF` | Knockout content planes, scorecard, forms, tables |
| Surface Muted | `--color-stone` | `#F1F5F9` | Subtle secondary wells, table headers, quiet tabs |
| Warm Taupe Accent | `--color-sand` | `#E6DDD4` | Secondary institutional CTA fill (transposed from `abliteration.ai`) |
| Warm Taupe Hover | `--color-sand-hover` | `#DACFC3` | Secondary CTA hover state |
| Ink Primary | `--color-navy` | `#0F172A` | Primary headings, body text, primary CTAs, footer block |
| Ink Secondary | `--color-slate` | `#334155` | Supporting body prose (> 9:1 on `#FFFFFF`) |
| Ink Muted | `--color-muted` | `#475569` | Captions, metadata, labels (> 6.8:1 on `#FFFFFF` / `#F8F9FA`) |
| Steel Border | `--color-border` | `#E2E8F0` | Hairlines, architectural frames, table dividers |
| Border Strong | `--color-border-strong` | `#CBD5E1` | Interactive control outlines & input edges |
| Verified / Compliant | `--color-verified` | `#14532D` | Compliant markers, ZDR indicators, verified badges |
| Verified Tint | `--color-verified-bg` | `#ECFDF3` | Soft backing strictly paired with `#14532D` text + icon |
| Exception / Critical | `--color-exception` | `#991B1B` | Flagged questioned-cost exception badges only |
| Exception Tint | `--color-exception-bg` | `#FEF2F2` | Soft backing strictly paired with `#991B1B` text + icon |
| Caution / Variance | `--color-caution` | `#92400E` | Budget drift / 10%+ rebudgeting warning markers |
| Caution Tint | `--color-caution-bg` | `#FFFBEB` | Soft backing strictly paired with `#92400E` text + icon |

**No purple/violet/indigo gradients. No dark-mode hero. No glow shadows.**

## 3. Typography System
- **Display Serif:** `Newsreader` (Google Fonts via `next/font/google`, weights 400/500/600, optical size) — authoritative editorial headings modeled after institutional print publications.
- **Body Sans:** `Inter` (weights 400/500/600) — high-legibility institutional prose, forms, and UI navigation.
- **Technical Monospace:** `IBM Plex Mono` (weights 400/500/600) — strictly for dollar amounts (`tabular-nums`), CFR citations (`2 CFR §200.313`), Transaction IDs, index labels (`01/`–`06/`), and packet metadata.
- **Modular Scale (Base 16px, ~1.25 step with tight editorial display tracking):**
  - Display Hero: `clamp(2.5rem, 4.4vw, 3.85rem)` / `1.04` line-height / `-0.025em`
  - Section H2: `clamp(1.85rem, 3vw, 2.6rem)` / `1.12` line-height / `-0.02em`
  - Card H3: `1.25rem` / `1.3`
  - Body Lead: `1.0625rem` / `1.6`
  - Body: `0.9375rem` / `1.6`
  - Meta / Citation: `0.75rem–0.8125rem` / `1.45`

## 4. Layout Geometry, Surfaces & Radii
- **Max Content Rail:** `1280px` centered with responsive padding (`px-5 sm:px-8 lg:px-10`).
- **Architectural Backdrop:** Light vertical dashed tick-matrix (`#CBD5E1` at restrained opacity) framing solid `#FFFFFF` / `#F8F9FA` knockout planes — directly transposing `abliteration.ai`'s blueprint precision without decorative clutter.
- **Radius Tokens (2 max):** `--radius-sm: 2px` (buttons, inputs, ledger cards, tabs — sharp institutional paper edge) and `--radius-md: 4px` (outer photographic frames and modals). Never blob-rounded cards.
- **Elevation:** Flat 1px `#E2E8F0` hairline borders on resting surfaces; soft diffused shadow reserved strictly for floating overlays/sheets inside photography frames.

## 5. Motion Language & Tool Integration Map
- **Concept Motion Character:** *Archival ledger press* — weighted, calm, decisive, zero cartoon bounce. Shared damped spring `{ stiffness: 380, damping: 38, mass: 0.9 }` for interactive layout indicators; `cubic-bezier(0.2, 0, 0, 1)` (`180–260ms`) for UI transitions; immediate `<= 90ms` pointer-down press compression (`scale: 0.985`). Respects `prefers-reduced-motion` everywhere.
- **Tool Integration:**
  1. **KokonutUI (Liquid Glass):** `src/components/ui/liquid-glass.tsx` — light-mode frosted alabaster refractive surface for the Zero Data Retention `0` counter card, hero optical citation lens, and mobile QR quick-bar.
  2. **React Bits (Shader Gradient Background):** `src/components/effects/shader-paper-bg.tsx` — subtle WebGL GLSL alabaster/stone/slate rag-paper grain gradient field (pauses offscreen/hidden, respects reduced motion, CSS fallback).
  3. **Bklit (Charts with Video Export):** `src/components/charts/bklit-exposure-chart.tsx` — interactive animated exposure/variance charts inside the Redacted Sample Binder with native **WebM video & PNG snapshot export** via Canvas `MediaRecorder`.
  4. **Limora (On-Brand Imagery):** Desaturated architectural photography in `public/images/` locked strictly to `#F8F9FA` / `#CBD5E1` / `#0F172A` palette (`hero-glass-corridor.png`, `policy-ledger-desk.png`, `privacy-vault-glass.png`).
  5. **Anime.js (Scroll & SVG Animations):** `src/components/effects/svg-ledger-draw.tsx` — Anime.js v4 scroll-triggered hairline SVG path tracing & subtle rule progression connecting GL-to-NOA verification stages.
  6. **Motion (Physics-Based Motion):** `motion/react` wrapped in `<MotionConfig reducedMotion="user">` powering shared `layoutId` tab rails, tactile press feedback, accordion height disclosures, and intake state transitions.
  7. **Rive (Interactive Cursor Animation):** `src/components/effects/cursor-reticle.tsx` — `@rive-app/react-canvas` wrapper ready for a custom `.riv` file in `siteConfig.riveSrc`, paired with a crisp high-DPI spring-damped optical citation reticle tracking pointer coordinates over the Executive Risk Scorecard (`(hover: hover) and (pointer: fine)` only).
  8. **Magic UI (Globe & Animated Beam):** `src/components/magicui/globe.tsx` (`cobe` alabaster cartographic globe marking Bellevue/Seattle HQ and national FAC filing corridors) + `src/components/magicui/animated-beam.tsx` (calm navy/forest citation signal beams linking Source Documents → `grantos` Python Engine → 6-Tab Workbook).

## 6. Legal & Brand Guardrails
- No government seals, OMB/GSA insignia, or implication of federal agency affiliation.
- No claim to be a licensed CPA attest firm; clearly state independent non-attest compliance technology & pre-audit advisory positioning.
- No retail SaaS pricing cards (`$X/mo`).
- No exclamation marks, zero hype filler, always institutional `"we / our technical & advisory team"` voice.
