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
    title: "AI Agent Builder",
    company: "Wati",
    year: "2025 — 26",
    role: "Senior Product Designer",
    timeline: "2025 — Present",
    team: "Design × AI × Engineering",
    tagline:
      "Letting businesses build internal AI agents with natural language — agents that do the work and report back on schedule.",
    brief:
      "An interface built on top of Wati that helps businesses create internal agents through natural language. The agents get jobs done, keep track of the business, and surface what matters — on time, as scheduled agents. Designed for people who have work to automate, not prompts to engineer.",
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
