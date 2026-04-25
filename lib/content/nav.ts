export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Case studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: { title: string; items: string[] }[] = [
  {
    title: "Services",
    items: [
      "Workflow Automation",
      "AI Agents",
      "System Integrations",
      "Data Pipelines",
      "Process Consulting",
    ],
  },
  {
    title: "Company",
    items: ["About", "Case studies", "Careers", "Blog"],
  },
  {
    title: "Contact",
    items: ["hello@automatab.com", "London, UK", "New York, NY"],
  },
];
