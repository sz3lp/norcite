export interface ReviewerProfile {
  name: string;
  credentials: string;
  role: string;
  background: string;
  linkedInUrl?: string;
}

export interface SiteConfig {
  brandName: string;
  shortMark: string;
  domain: string;
  intakeEmail: string;
  billingEmail: string;
  /** Populate with your real Bellevue/Seattle street suite before launching Wave 1 */
  streetAddress: string;
  officeAddress: string;
  /** Populate with named lead principal / CPA advisor & LinkedIn URL before launch */
  principalName: string;
  principalRole: string;
  linkedInUrl: string;
  phoneNumber: string;
  intakeWindow: string;
  /** Populate with real names, CPA/CGFM credentials, and LinkedIn links to render in "Who reviews your binders" */
  reviewers: ReviewerProfile[];
  /** Optional Loom embed URL for /r/[slug] */
  loomEmbedUrl: string;
  /** Optional Calendly scheduling URL for /r/[slug] */
  calendlyUrl: string;
  /** Optional path under /public/rive/ for a custom Rive cursor state machine (.riv) */
  riveCursorSrc: string;
  riveStateMachine: string;
  legalDisclaimer: string;
}

export const siteConfig: SiteConfig = {
  brandName: "Norcite",
  shortMark: "Norcite",
  domain: "norcite.com",
  intakeEmail: "intake@norcite.com",
  billingEmail: "billing@norcite.com",
  streetAddress: "",
  officeAddress: "Bellevue, Washington",
  principalName: "",
  principalRole: "",
  linkedInUrl: "",
  phoneNumber: "",
  intakeWindow: "Scheduling available during Pacific Time business hours.",
  reviewers: [],
  loomEmbedUrl: "",
  calendlyUrl: "",
  riveCursorSrc: "",
  riveStateMachine: "CursorState",
  legalDisclaimer:
    "Norcite is a private, independent compliance technology and pre-audit advisory provider. We are not a federal government agency, are not affiliated with OMB or GSA, and do not perform CPA attest or Single Audit opinion services.",
};

export const navigationLinks = [
  { label: "Methodology", href: "/#methodology" },
  { label: "Sample output", href: "/#sample" },
  { label: "Engagements", href: "/#engagements" },
  { label: "Security", href: "/security" },
] as const;
