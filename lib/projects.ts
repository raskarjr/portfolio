export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  index: string;
  title: string;
  company: string;
  year: string;
  role: string;
  timeline: string;
  team: string;
  tagline: string;
  brief: string;
  tags: string[];
  metrics: Metric[];
  placeholder: boolean;
  art: "inbox" | "agents";
};

export const projects: Project[] = [
  {
    slug: "team-inbox",
    index: "01",
    title: "Team Inbox, redesigned in the open",
    company: "Wati",
    year: "2025",
    role: "Senior Product Designer",
    timeline: "2024 — 2025",
    team: "Design × Product × Engineering",
    tagline:
      "Rebuilding the busiest screen in the product — told change by change, with the reasoning behind every decision.",
    brief:
      "Wati's Team Inbox is where thousands of businesses answer their customers every day. The job: evolve the interface piece by piece without breaking anyone's flow. This case study walks through the redesign the way it actually happened — the original UI, the component being changed, the new design, and why.",
    tags: ["B2B SaaS", "UX Overhaul", "Interactive Story"],
    metrics: [
      { value: "●●●", label: "Impact metric" },
      { value: "●●●", label: "Impact metric" },
      { value: "●●●", label: "Impact metric" },
    ],
    placeholder: true,
    art: "inbox",
  },
  {
    slug: "ai-agent-builder",
    index: "02",
    title: "Internal Agents",
    company: "Wati",
    year: "2026",
    role: "Senior Product Designer",
    timeline: "May 2026 — Present",
    team: "CEO × Product × Design — sole designer",
    tagline:
      "Businesses shouldn't have to learn the dashboard. A workforce of AI agents that learns the business instead — and hands back only decisions.",
    brief:
      "Every business that buys Wati has to learn Wati. This project inverts that: AI agents read the customer conversations, learn what the business needs — hot leads, escalations, SLA breaches — and hand back only the decisions that need a human. Told through three working prototypes, one rejected direction, and the alignment they bought.",
    tags: ["AI", "0 → 1", "Enterprise"],
    metrics: [
      { value: "●●●", label: "Impact metric" },
      { value: "●●●", label: "Impact metric" },
      { value: "●●●", label: "Impact metric" },
    ],
    placeholder: true,
    art: "agents",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
