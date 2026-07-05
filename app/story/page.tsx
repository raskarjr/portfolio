import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Portrait } from "@/components/portrait";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Story",
  description:
    "The journey so far — from consulting UX to scaling B2B SaaS and designing AI products.",
};

const chapters = [
  {
    period: "2019 — 2020 · Thence",
    title: "Learning the craft, everywhere at once",
    body: "Consulting UX across industries — enterprise and consumer, B2B and B2C. Research, journeys, wireframes, workshops. The lesson that stuck: design only matters when it changes what the business can do.",
  },
  {
    period: "2020 — 2022 · Klub",
    title: "Design as a system, not a screen",
    body: "Built a shared design system across multiple fintech products and improved onboarding conversion by ~10% through usability testing and iteration. Learned to argue for design in the language of numbers.",
  },
  {
    period: "2023 — Now · Wati",
    title: "Designing what AI makes possible",
    body: "Designed Wati's AI Agent Builder, built a machine-readable design system, led the UX expansion from WhatsApp-only to a multi-channel suite, and launched WhatsApp Calling 0→1 — 430% month-over-month growth in calling volume.",
  },
];

export default function StoryPage() {
  return (
    <>
      <PageHeader
        label="Story"
        title="Function first."
        titleAccent="Form always."
        intro="Product designer with 5+ years designing and scaling B2B SaaS. I believe good design is useful before it is beautiful — and that the best design decisions are business decisions made with taste."
      />

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
        <div className="grid gap-16 md:grid-cols-[2fr_3fr] md:gap-20">
          {/* Portrait */}
          <Reveal>
            <div className="sticky top-28">
              <Portrait />
            </div>
          </Reveal>

          {/* Chapters */}
          <div className="flex flex-col gap-14 md:gap-20">
            {chapters.map((chapter, i) => (
              <Reveal key={chapter.period} delay={i * 0.05}>
                <div className="border-l-2 border-line pl-6 transition-colors hover:border-accent md:pl-10">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted">
                    {chapter.period}
                  </p>
                  <h2 className="mt-3 text-2xl font-medium tracking-tight md:text-3xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted">
                    {chapter.body}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal>
              <div className="rounded-2xl bg-surface/75 p-8 backdrop-blur-md md:p-10">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Now
                </p>
                <p className="mt-4 text-xl leading-relaxed md:text-2xl">
                  Looking for a senior product design role on a team where
                  design has a seat at the business table — ideally building
                  with AI, at speed, with people who sweat the details.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent"
                >
                  Say hello <span aria-hidden>↗</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
