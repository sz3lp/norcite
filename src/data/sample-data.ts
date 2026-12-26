export interface TargetFirm {
  firmName: string;
  recipientFirstName?: string;
  singleAuditCount: number;
  totalFederalSpend: string;
  priorFindingsCount: number;
  cycleDeadline: string;
}

export const defaultTargetFallback: TargetFirm = {
  firmName: "Executive Packet Recipient",
  recipientFirstName: "",
  singleAuditCount: 28,
  totalFederalSpend: "$112.4M",
  priorFindingsCount: 9,
  cycleDeadline: "March 31, 2027",
};

export interface BudgetVariancePoint {
  category: string;
  budget: number;
  actual: number;
  variancePct: number;
  flagged: boolean;
}

export const budgetVarianceData: BudgetVariancePoint[] = [
  { category: "Personnel", budget: 192000, actual: 196400, variancePct: 2.3, flagged: false },
  { category: "Fringe", budget: 48000, actual: 49100, variancePct: 2.3, flagged: false },
  { category: "Equipment", budget: 35000, actual: 47400, variancePct: 35.4, flagged: true },
  { category: "Contractual", budget: 118000, actual: 131920, variancePct: 11.8, flagged: true },
  { category: "Travel", budget: 24000, actual: 22650, variancePct: -5.6, flagged: false },
  { category: "Supplies", budget: 31000, actual: 34250, variancePct: 10.5, flagged: true },
];

export interface ExposureBreakdownItem {
  rule: string;
  citation: string;
  amount: number;
  transactions: number;
  severity: "Critical" | "High" | "Review";
}

export const exposureBreakdownData: ExposureBreakdownItem[] = [
  {
    rule: "Equipment threshold misclass.",
    citation: "2 CFR §200.313",
    amount: 12400,
    transactions: 3,
    severity: "Critical",
  },
  {
    rule: "Out-of-period expenditures",
    citation: "2 CFR §200.309",
    amount: 11850,
    transactions: 8,
    severity: "High",
  },
  {
    rule: "Category variance above 10%",
    citation: "2 CFR §200.308",
    amount: 9100,
    transactions: 14,
    severity: "Review",
  },
  {
    rule: "FFATA subaward reporting gap",
    citation: "2 CFR §170 / $30K",
    amount: 6250,
    transactions: 7,
    severity: "High",
  },
  {
    rule: "Unallowable catering and alcohol",
    citation: "2 CFR §200.423",
    amount: 3250,
    transactions: 2,
    severity: "Critical",
  },
];

export interface CitationFinding {
  id: string;
  txnId: string;
  severity: "Critical" | "High";
  title: string;
  amount: string;
  citation: string;
  awardRef: string;
  noaPage: string;
  verbatimNoaQuote: string;
  glMemo: string;
  ledgerDate: string;
  accountCode: string;
  remediationNote: string;
}

export const sampleFindings: CitationFinding[] = [
  {
    id: "EX-004",
    txnId: "GL-2026-08419",
    severity: "Critical",
    title: "Equipment capitalization threshold violation",
    amount: "$12,400.00",
    citation: "2 CFR §200.313",
    awardRef: "HHS-ACF-93.XXX (Redacted)",
    noaPage: "NOA PDF, page 7, Term 14(b)",
    verbatimNoaQuote:
      "\"Tangible personal property having a useful life of more than one year and a per-unit acquisition cost equal to or exceeding $10,000 must be capitalized, tagged in the federal property register, and approved in advance under the Equipment line.\"",
    glMemo: "VEND-1904 Lab Spectrometer Assembly, posted to Supplies 5410",
    ledgerDate: "2026-05-14",
    accountCode: "5410-FED-SUPP",
    remediationNote:
      "Reclassify to Federal Fixed Asset Clearing (1640), update the property inventory log, and attach pre-award capital approval prior to fieldwork.",
  },
  {
    id: "EX-011",
    txnId: "GL-2026-09102",
    severity: "Critical",
    title: "Unallowable catering and alcohol expenditure",
    amount: "$3,250.00",
    citation: "2 CFR §200.423",
    awardRef: "ED-OESE-84.XXX (Redacted)",
    noaPage: "NOA PDF, page 11, Special Condition 4",
    verbatimNoaQuote:
      "\"Costs of alcoholic beverages, entertainment, and social reception catering are strictly unallowable charges to federal funds under Uniform Guidance Subpart E.\"",
    glMemo: "VEND-3318 Annual Grantee Reception Bar and Hors d'oeuvres",
    ledgerDate: "2026-06-22",
    accountCode: "5820-CONF-EXP",
    remediationNote:
      "Remove the full $3,250.00 from the federal fund cost center and transfer it to unrestricted fund 0100 before the SEFA is finalized.",
  },
];

export interface WorkbookTabPreview {
  tabKey: string;
  label: string;
  rowCount: string;
  description: string;
  columns: string[];
  rows: string[][];
}

export const workbookTabs: WorkbookTabPreview[] = [
  {
    tabKey: "summary",
    label: "Summary",
    rowCount: "14 metrics",
    description: "Award-level risk summary, questioned-cost roll-up, and SEFA reconciliation status.",
    columns: ["Metric", "Result", "Threshold", "Status"],
    rows: [
      ["Total Transactions Tested", "4,182", "100% Population", "Verified"],
      ["Flagged Exceptions", "34", "Materiality >= $500", "Review Required"],
      ["Questioned-Cost Exposure", "$42,850.00", "$0 Target", "Flagged"],
      ["SEFA-to-GL Tie-Out Delta", "$0.00", "< $1.00 Rounding", "Reconciled"],
    ],
  },
  {
    tabKey: "exceptions",
    label: "Exceptions",
    rowCount: "34 rows",
    description: "Transaction-level exceptions locked to NOA PDF page numbers and exact CFR citations.",
    columns: ["Txn ID", "Amount", "CFR Rule", "NOA Page"],
    rows: [
      ["GL-2026-08419", "$12,400.00", "2 CFR §200.313", "p. 7, §14(b)"],
      ["GL-2026-09102", "$3,250.00", "2 CFR §200.423", "p. 11, SC-4"],
      ["GL-2026-06114", "$4,680.00", "2 CFR §200.309", "p. 2, PoP"],
      ["GL-2026-07740", "$6,250.00", "FFATA $30K", "p. 9, Subaward"],
    ],
  },
  {
    tabKey: "bva",
    label: "Budget vs. Actual",
    rowCount: "6 categories",
    description: "Category drift check identifying federal lines exceeding 10% of approved budget.",
    columns: ["Category", "Approved", "Actual", "Variance"],
    rows: [
      ["Personnel", "$192,000.00", "$196,400.00", "+2.3%"],
      ["Equipment", "$35,000.00", "$47,400.00", "+35.4% Flag"],
      ["Contractual", "$118,000.00", "$131,920.00", "+11.8% Flag"],
      ["Supplies", "$31,000.00", "$34,250.00", "+10.5% Flag"],
    ],
  },
  {
    tabKey: "ffata",
    label: "FFATA Log",
    rowCount: "7 rows",
    description: "Pass-through monitoring log aligned with the $30,000 FFATA threshold and Nov 27 OMB Supplement.",
    columns: ["Subrecipient", "Obligated", "UEI Check", "Reporting Status"],
    rows: [
      ["Metro Youth Coalition", "$48,500.00", "Active", "Due 30 Days"],
      ["Harbor Health Clinic", "$32,000.00", "Active", "Filed"],
      ["Westside Literacy Org", "$29,400.00", "Active", "Below Threshold"],
      ["Olympic Transit Pool", "$64,200.00", "Pending", "Action Needed"],
    ],
  },
  {
    tabKey: "pbc",
    label: "PBC Checklist",
    rowCount: "12 items",
    description: "Document request list formatted to send to the client controller ahead of fieldwork.",
    columns: ["Ref", "Artifact Required", "Linked Exception", "Owner"],
    rows: [
      ["PBC-01", "Prior-approval memo (Equipment)", "EX-004", "Controller"],
      ["PBC-02", "Unrestricted transfer JE", "EX-011", "Accounting Mgr"],
      ["PBC-03", "Signed subaward agreement", "FFATA-04", "Grants Dir."],
      ["PBC-04", "Final SF-425 quarterly tie-out", "SEFA-01", "CFO"],
    ],
  },
  {
    tabKey: "reclass",
    label: "Reclass Notes",
    rowCount: "9 entries",
    description: "Proposed adjusting journal entries ready for QuickBooks, Sage Intacct, and NetSuite import.",
    columns: ["JE Draft", "Debit Acct", "Credit Acct", "Amount"],
    rows: [
      ["JE-PA-01", "1640 Fixed Asset", "5410 Fed Supplies", "$12,400.00"],
      ["JE-PA-02", "0100 Unrestricted", "5820 Conf Exp", "$3,250.00"],
      ["JE-PA-03", "1190 Pre-Award AR", "5320 Travel", "$4,680.00"],
      ["JE-PA-04", "2410 Due to Fund", "5500 Supplies", "$1,120.00"],
    ],
  },
];

export const coverageLedger = [
  {
    heading: "General Ledger exports",
    detail: "QuickBooks Online, QuickBooks Desktop, Sage Intacct, and NetSuite CSV exports. No live ERP logins or credentials required.",
  },
  {
    heading: "Federal guidance scope",
    detail: "2 CFR Part 200 Uniform Guidance (Subpart E allowability), period-of-performance bounds, $10,000 equipment thresholds, and the November 27 OMB Compliance Supplement.",
  },
  {
    heading: "Public data & pass-throughs",
    detail: "Federal Audit Clearinghouse (api.fac.gov) exposure benchmarking, $30,000 FFATA subaward reporting logs, and SEFA-to-GL reconciliation.",
  },
  {
    heading: "Transfer and deletion",
    detail: "One-time encrypted drop links issued after intake, Zero Data Retention API processing for clause extraction, and automatic deletion within 7 calendar days of binder delivery.",
  },
] as const;

export const faqItems = [
  {
    question: "Are you a licensed CPA firm or performing the Single Audit itself?",
    answer:
      "No. Norcite is an independent, non-attest compliance technology and pre-audit advisory provider. We do not issue audit opinions or act as external auditors. Our deterministic checks and QA review support your engagement team prior to fieldwork so managing partners stay clear under AICPA independence rules.",
  },
  {
    question: "How do you prevent model hallucinations on federal grant rules?",
    answer:
      "Rule extraction and ledger testing run separately. Language models are used strictly inside a Zero Data Retention API boundary to pull award dates, budget caps, and special conditions from the Notice of Award PDF, anchoring every extracted rule to its exact page number and quote. Every transaction check against the General Ledger then executes in deterministic Python scripts.",
  },
  {
    question: "What files do we send for a 24-hour anonymized sample scan?",
    answer:
      "One anonymized federal Notice of Award PDF and one matching General Ledger CSV export from QuickBooks, Sage Intacct, or NetSuite. Remove employee SSNs, donor names, and banking identifiers before upload. We never request direct ERP access.",
  },
  {
    question: "How is client data stored and deleted after binder delivery?",
    answer:
      "Files move through encrypted transfer links issued after intake. Nothing is stored in public web forms or local disk folders. Source files and working tables are deleted within 7 calendar days of final binder delivery, or immediately upon written request to intake@norcite.com.",
  },
  {
    question: "How does White-Label CPA Firm Capacity fit March 31, June 30, and September 30 peaks?",
    answer:
      "Regional firms carrying 15 to 75 Single Audits reserve pre-audit turnaround ahead of filing deadlines. As clients close their books, your team sends anonymized GL exports and NOAs. Within 48 hours we return a risk summary, citation-locked finding cards, and a 6-tab remediation workbook ready for senior review.",
  },
  {
    question: "Why are engagement fees not published as monthly software plans?",
    answer:
      "Single Audit engagements vary by federal award count, subrecipient pass-through complexity, and filing-cycle timing. After the complimentary 24-hour diagnostic scan, we send a fixed, scope-specific schedule for firm-wide capacity, wholesale CFO rosters, or single-entity readiness work.",
  },
] as const;

export const engagementModels = [
  {
    id: "white-label-cpa",
    audience: "Regional CPA firms (15 to 75 Single Audits)",
    title: "White-Label CPA Firm Capacity",
    summary:
      "Supports managing partners through March 31, June 30, and September 30 filing deadlines without hiring seasonal senior managers.",
    deliverables: [
      "GL-to-NOA scrubbing delivered inside your firm's review workflow",
      "48-hour risk scorecard and citation-locked exception binders",
      "Independent Single Audit compliance specialist QA pass before handoff",
      "6-tab Excel remediation workbook ready for your PBC tracker",
    ],
    ctaLabel: "Request capacity schedule",
    trackValue: "White-Label CPA Firm Capacity",
  },
  {
    id: "fractional-cfo",
    audience: "Boutique nonprofit CFO practices",
    title: "Fractional CFO Wholesale Partner",
    summary:
      "Per-client backend with no upfront seat commitment, enabling fractional CFO teams to prepare audit-ready binders across federally funded clients.",
    deliverables: [
      "Batch intake for QuickBooks, Sage Intacct, and NetSuite exports",
      "Budget drift (>10%) and $10,000 equipment threshold screening",
      "FFATA $30,000 subaward and pass-through compliance logs",
      "Wholesale per-entity turnaround without annual seat fees",
    ],
    ctaLabel: "Discuss wholesale terms",
    trackValue: "Fractional CFO Wholesale Partner",
  },
  {
    id: "single-entity",
    audience: "Nonprofit CFOs and board treasurers",
    title: "Single-Entity Readiness Review",
    summary:
      "A 48-hour pre-audit scrub across active federal awards ahead of external auditor fieldwork, built to resolve prior findings early.",
    deliverables: [
      "Full-population checks for out-of-period and Subpart E unallowable costs",
      "SEFA-to-GL reconciliation across active assistance listings",
      "Proposed reclassification journal entries for your controller",
      "Summary risk memo written for audit committee review",
    ],
    ctaLabel: "Request 24-hour review",
    trackValue: "Single-Entity Pre-Audit Readiness Sprint",
  },
] as const;
