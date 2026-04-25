export type CaseStudy = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  outcome: string;
  industry: string;
  team: string;
  time: string;
  body: string[];
  results: { label: string; value: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "vault-finance",
    tag: "Fintech",
    title: "How Vault Finance reduced invoice processing time by 80%",
    summary:
      "Manual invoice processing was consuming 20 hours a week across the finance team. We built a document AI pipeline that classifies, extracts, and routes invoices automatically.",
    outcome: "80% faster processing · £40k saved annually",
    industry: "Financial services",
    team: "3-person finance team",
    time: "3 weeks to deploy",
    body: [
      "Vault Finance processed 600+ invoices monthly across four subsidiaries. Each invoice required a team member to open, classify by type, extract key data fields, match against POs, and route for approval — a process taking 2–5 minutes per document.",
      "We designed a document intelligence pipeline using a fine-tuned extraction model connected to their accounting system via API. The workflow automatically classifies each invoice, extracts line items and totals with 97% accuracy, matches against open purchase orders, and routes exceptions to the appropriate approver.",
      "Edge cases (damaged documents, non-standard formats, unmatched POs) are flagged for human review with full context attached, so the reviewer can approve with a single click rather than re-doing the extraction work from scratch.",
      "Since deployment, the pipeline processes 94% of invoices with zero human involvement. The finance team's involvement has shifted from data entry to exception review — a role they find substantially more engaging.",
    ],
    results: [
      { label: "Manual time saved", value: "18h/week" },
      { label: "Processing accuracy", value: "97%" },
      { label: "Annual cost saving", value: "£40k" },
      { label: "Deploy time", value: "3 weeks" },
    ],
  },
  {
    slug: "thread-and-co",
    tag: "E-commerce",
    title: "Giving Thread & Co an always-on customer support agent",
    summary:
      "Their support team was drowning in repetitive queries. A trained AI agent now handles 70% of tickets end-to-end, with warm handoff for complex cases.",
    outcome: "70% tickets resolved automatically · 4h avg response → 3 min",
    industry: "E-commerce / retail",
    team: "2-person support team",
    time: "4 weeks to deploy",
    body: [
      "Thread & Co, an independent fashion retailer, received 200–400 support tickets daily during peak periods. Their two-person support team was spending 90% of their day on queries about order status, returns, and sizing — leaving almost no time for complex cases or proactive customer engagement.",
      "We built a support agent trained on Thread & Co's full product catalogue, returns policy, and historical ticket resolutions. The agent integrates directly with their Shopify store and helpdesk, giving it real-time access to order data, tracking information, and return eligibility.",
      "The agent handles order status queries, initiates approved returns, sends tracking updates, and escalates nuanced complaints to the human team with a full case summary — so the support manager can respond within seconds rather than re-reading the ticket history.",
      "Escalation logic was carefully calibrated over the first two weeks to minimise false positives (cases sent to humans that didn't need to be) while ensuring any frustrated or complex customer always reaches a person quickly.",
    ],
    results: [
      { label: "Tickets auto-resolved", value: "70%" },
      { label: "Avg response time", value: "3 min" },
      { label: "Customer satisfaction", value: "+18pts" },
      { label: "Deploy time", value: "4 weeks" },
    ],
  },
  {
    slug: "carelink-group",
    tag: "Healthcare ops",
    title: "Automating referral coordination for CareLink Group",
    summary:
      "A network of clinics was losing patient referrals in email inboxes. We built a structured intake and routing system that tracks every referral to completion.",
    outcome: "100% referral tracking · 3-day follow-up → same-day",
    industry: "Healthcare operations",
    team: "5 clinic coordinators",
    time: "6 weeks to deploy",
    body: [
      "CareLink Group manages a network of 14 specialist clinics. Referrals arrived via a mix of fax, email, and an outdated portal — and tracking whether each referral had been actioned, scheduled, or followed up required manual checking across three systems.",
      "We built a unified referral intake pipeline that captures incoming referrals from all channels, creates a structured record in their case management system, assigns a coordinator, and sets automated follow-up tasks with deadlines.",
      "An AI extraction layer reads incoming referral documents (including handwritten fax scans) and populates the structured record with patient details, referral urgency, and required specialty — dramatically reducing the time coordinators spend on data entry.",
      "Coordinators now work from a single queue view rather than monitoring multiple inboxes. Referrals are colour-coded by urgency and days outstanding, with automated reminders triggered if no action is taken within the required window.",
    ],
    results: [
      { label: "Referral visibility", value: "100%" },
      { label: "Follow-up time", value: "Same-day" },
      { label: "Data entry time", value: "−70%" },
      { label: "Deploy time", value: "6 weeks" },
    ],
  },
  {
    slug: "meridian",
    tag: "SaaS",
    title: "Reducing Meridian's sales ops overhead by half",
    summary:
      "Sales reps were spending 40% of their time on CRM hygiene, reporting, and follow-up scheduling. We automated the entire ops layer around their pipeline.",
    outcome: "40% of rep time reclaimed · Pipeline accuracy from 60% → 95%",
    industry: "B2B SaaS",
    team: "12-person sales team",
    time: "5 weeks to deploy",
    body: [
      "Meridian, a B2B SaaS company, had a sales team of 12 spending an estimated 40% of their time on non-selling tasks: updating CRM fields after calls, creating follow-up tasks, writing meeting summaries, and pulling data for weekly pipeline reviews.",
      "We built an automation layer around their existing CRM (HubSpot) that auto-populates deal fields from call transcripts via a meeting intelligence integration, creates next-step tasks based on conversation outcomes, drafts follow-up emails for rep review, and generates a live pipeline dashboard from real-time CRM data.",
      "The weekly pipeline review — previously a 90-minute manual report-building exercise — is now a live dashboard that updates continuously. Forecast accuracy improved from roughly 60% to 95% because the underlying CRM data is now consistently maintained.",
      "Reps report the biggest change is psychological: CRM now feels like it works for them rather than against them. Adoption rates improved measurably without any mandate from management.",
    ],
    results: [
      { label: "Rep time reclaimed", value: "40%" },
      { label: "Pipeline accuracy", value: "95%" },
      { label: "CRM adoption", value: "+35%" },
      { label: "Deploy time", value: "5 weeks" },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
