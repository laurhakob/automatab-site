export type ServiceTab = {
  label: string;
  headline: string;
  body: string;
  points: string[];
};

export const serviceTabs: ServiceTab[] = [
  {
    label: "Workflow automation",
    headline: "Turn repetitive work into hands-free pipelines.",
    body: "We map your existing processes, identify bottleneck steps, and deploy automated workflows that run reliably in the background — so your team focuses on the 10% that actually needs them.",
    points: [
      "Process mapping and audit",
      "Trigger-based automation across tools",
      "Error handling and alerting built in",
      "Continuous monitoring and optimisation",
    ],
  },
  {
    label: "AI agents",
    headline: "Intelligent agents that take action, not just answers.",
    body: "Custom AI agents that can research, decide, draft, and execute multi-step tasks autonomously — connected to your data sources and tools.",
    points: [
      "Custom model fine-tuning available",
      "Agents with tool access (email, CRM, search)",
      "Human-in-the-loop override controls",
      "Full audit trail for every action",
    ],
  },
  {
    label: "Integrations",
    headline: "Your whole stack, finally talking to itself.",
    body: "We connect disparate systems — CRMs, ERPs, data warehouses, APIs — so information flows where it needs to go without manual copying or fragile spreadsheet bridges.",
    points: [
      "200+ native connectors",
      "Custom API integrations",
      "Real-time and batch sync modes",
      "Data transformation and normalisation",
    ],
  },
  {
    label: "Analytics",
    headline: "Automation you can see, measure, and trust.",
    body: "Every workflow we deploy includes observability dashboards so you always know what is running, what succeeded, and where to look when something needs attention.",
    points: [
      "Live execution dashboards",
      "ROI and time-saved reporting",
      "Anomaly detection and alerting",
      "Monthly performance reviews",
    ],
  },
];

export type Service = {
  tag: string;
  title: string;
  body: string;
};

export const services: Service[] = [
  { tag: "Automation", title: "Workflow automation", body: "Map, design, and deploy automated pipelines for any repeatable process — from data entry to complex multi-step approvals." },
  { tag: "Agents", title: "AI agent development", body: "Custom agents that research, decide, and act — connected to your tools. Built with human oversight and full auditability." },
  { tag: "Integration", title: "System integrations", body: "Connect your CRM, ERP, databases, and SaaS stack so data flows without manual intervention or fragile imports." },
  { tag: "Analytics", title: "Process analytics", body: "Observability dashboards that show exactly what's running, what succeeded, and where your biggest opportunities are." },
  { tag: "Consulting", title: "Process consulting", body: "A structured discovery sprint to audit your operations, identify the highest-value automation opportunities, and build a prioritised roadmap." },
  { tag: "Data", title: "Data pipelines", body: "ETL and real-time data pipelines that keep your warehouse, BI tools, and operational systems in sync without manual exports." },
];

export type EngagementModel = {
  title: string;
  tag: string;
  desc: string;
  bullets: string[];
};

export const engagementModels: EngagementModel[] = [
  {
    title: "Project-based",
    tag: "Fixed scope",
    desc: "A clear brief, a defined deliverable, a fixed fee. Best for teams with a specific process to automate.",
    bullets: [
      "Scoped discovery call",
      "Defined deliverables and timeline",
      "Fixed price — no surprises",
      "30-day post-launch support included",
    ],
  },
  {
    title: "Retainer",
    tag: "Ongoing",
    desc: "A monthly partnership for teams that want to continuously build, optimise, and expand their automation stack.",
    bullets: [
      "Dedicated Automatab team",
      "Unlimited workflow requests",
      "Monthly strategy and review call",
      "Priority response and support",
    ],
  },
];
