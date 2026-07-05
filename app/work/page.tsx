import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { PageHeader } from "@/components/page-header";
import { PlaceholderShot } from "@/components/placeholder-shot";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies in B2B SaaS product design — told with the reasoning behind every decision.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        label="Work"
        title="Design that moves"
        titleAccent="metrics."
        intro="Case studies from 5+ years of scaling B2B SaaS — each one told the way it actually happened: the problem, the constraints, the decisions, and what changed for the business."
      />

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
        <div className="flex flex-col gap-16 md:gap-24">
          {projects.map((project) => (
            <Reveal key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                className="group grid gap-6 md:grid-cols-2 md:items-center md:gap-12"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface ${
                    project.art === "inbox"
                      ? "bg-[radial-gradient(120%_120%_at_15%_0%,rgba(255,77,0,0.16),transparent_65%)]"
                      : "bg-[radial-gradient(120%_120%_at_85%_0%,rgba(78,80,255,0.16),transparent_65%)]"
                  }`}
                >
                  <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    <PlaceholderShot variant={project.art} />
                  </div>
                </div>
                <div>
                  <p className="font-mono text-xs text-muted">
                    {project.index} · {project.company} · {project.year}
                  </p>
                  <h2 className="mt-3 text-3xl font-medium tracking-tight transition-colors group-hover:text-accent md:text-4xl">
                    {project.title}
                  </h2>
                  <p className="mt-4 max-w-md leading-relaxed text-muted">
                    {project.tagline}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
                    Read the case study
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24">
          <div className="rounded-2xl border border-dashed border-line p-10 text-center md:p-16">
            <p className="font-serif text-2xl italic text-muted md:text-3xl">
              More stories being written…
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
