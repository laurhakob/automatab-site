export type TeamMember = {
  name: string;
  role: string;
  init: string;
  bio: string;
};

export const team: TeamMember[] = [
  {
    name: "Aisha Clarke",
    role: "Founder & CEO",
    init: "AC",
    bio: "Former ML engineer at a Series B fintech. Built her first internal automation in a weekend — and never looked back.",
  },
  {
    name: "Marco Solis",
    role: "Head of Engineering",
    init: "MS",
    bio: "Systems architect with 12 years building data infrastructure. Specialist in event-driven architectures and agent frameworks.",
  },
  {
    name: "Priya Nair",
    role: "Head of Delivery",
    init: "PN",
    bio: "Operations lead who ran process improvement programmes at two PE-backed companies before joining Automatab at founding.",
  },
  {
    name: "Tom Everett",
    role: "Lead Automation Engineer",
    init: "TE",
    bio: "Fluent in n8n, Temporal, Make, and custom Python. If it can be automated, Tom has already thought of three ways to do it.",
  },
  {
    name: "Lena Fischer",
    role: "AI Research Lead",
    init: "LF",
    bio: "PhD in computational linguistics. Leads prompt engineering, model selection, and the design of our agent reasoning systems.",
  },
  {
    name: "Jasper Kim",
    role: "Client Partner",
    init: "JK",
    bio: "Works with clients from kickoff through to quarterly reviews, making sure every project delivers real, measurable results.",
  },
];

export const aboutFacts: { label: string; value: string }[] = [
  { label: "Founded", value: "2023" },
  { label: "Team size", value: "18 specialists" },
  { label: "Clients served", value: "40+ companies" },
  { label: "Hours saved monthly", value: "4,000+" },
  { label: "Offices", value: "London · New York" },
];

export const values: { title: string; body: string }[] = [
  {
    title: "Clarity over cleverness",
    body: "We build the simplest automation that solves the problem, not the most impressive one. Every workflow is something you could explain to a new employee.",
  },
  {
    title: "Ownership at every step",
    body: "We are responsible for outcomes, not just deliverables. If something we built breaks, we fix it — no finger-pointing, no re-scoping.",
  },
  {
    title: "Honest timelines",
    body: "We quote what we can deliver, and we deliver what we quote. We would rather lose a sale than over-promise.",
  },
];
