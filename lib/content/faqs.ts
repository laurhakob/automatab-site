export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "How long does a typical project take?",
    a: "Most automation projects take 2–6 weeks from kickoff to production deployment. A straightforward workflow integration can be live in under two weeks; a multi-agent system with custom model work typically takes 4–8 weeks.",
  },
  {
    q: "Do we need an existing technical team?",
    a: "No. We work directly with operational and business stakeholders and handle all technical implementation ourselves. If you have engineers you want involved, we collaborate closely with them too.",
  },
  {
    q: "What tools and platforms do you support?",
    a: "We support 200+ platforms out of the box — including Salesforce, HubSpot, Notion, Airtable, Slack, Google Workspace, SAP, and most modern SaaS products. Custom integrations are available for any tool with an API.",
  },
  {
    q: "How is pricing structured?",
    a: "We offer project-based engagements with a clear scope and fixed fee, and a monthly retainer option for ongoing optimisation and new workflow development. Contact us for a tailored estimate.",
  },
  {
    q: "What happens after the automation goes live?",
    a: "All deployments come with a 30-day stabilisation period with free support. After that, you can manage automations yourself via the dashboard, or stay on retainer for continued development.",
  },
];

export const processSteps: { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "Discovery",
    body: "We audit your current processes, identify automation opportunities, and calculate the potential time saved.",
  },
  {
    n: "02",
    title: "Design",
    body: "We design the workflow architecture, choose the right tools, and document the full logic before writing a line of code.",
  },
  {
    n: "03",
    title: "Build",
    body: "Our engineers build and test each automation in a staging environment, with regular demos and your sign-off at each step.",
  },
  {
    n: "04",
    title: "Launch",
    body: "We deploy to production, monitor closely for 30 days, and hand you a clear dashboard to manage everything yourself.",
  },
];

export const stats: [string, string][] = [
  ["40+", "Companies automated"],
  ["200+", "Workflows deployed"],
  ["65%", "Avg manual work reduced"],
  ["99.8%", "Production uptime"],
];
