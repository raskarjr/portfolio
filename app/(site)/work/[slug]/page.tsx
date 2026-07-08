import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { PlaceholderShot } from "@/components/placeholder-shot";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.tagline };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next =
    projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length];

  return (
    <article className="mx-auto max-w-7xl px-5 pb-28 pt-36 md:px-8 md:pb-40 md:pt-44">
      {/* Title */}
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Case study · {project.index}
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
          {project.title}
        </h1>
      </Reveal>

      {/* Background block — company, role, "what was the job about" */}
      <Reveal className="mt-14 md:mt-20">
        <div className="grid gap-10 rounded-2xl border border-line bg-surface/75 p-8 backdrop-blur-md md:grid-cols-[1fr_2fr] md:gap-16 md:p-12">
          <div className="flex flex-col gap-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 font-serif text-2xl italic text-accent">
              {/* Wati logo goes here once assets arrive */}
              W
            </div>
            <dl className="space-y-5">
              {[
                ["Company", project.company],
                ["Role", project.role],
                ["Timeline", project.timeline],
                ["Team", project.team],
              ].map(([term, detail]) => (
                <div key={term}>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {term}
                  </dt>
                  <dd className="mt-1 text-sm">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-widest text-muted">
              What was the job about
            </h2>
            <p className="mt-4 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
              {project.brief}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Impact strip */}
      <Reveal className="mt-6">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {project.metrics.map((metric, i) => (
            <div key={i} className="bg-background p-8 md:p-10">
              <p className="text-4xl font-medium tracking-tight text-muted/50 md:text-5xl">
                {metric.value}
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
        {project.placeholder && (
          <p className="mt-3 text-center font-mono text-[11px] text-muted">
            Metrics land with the full story — in progress.
          </p>
        )}
      </Reveal>

      {/* Hero visual */}
      <Reveal className="mt-16 md:mt-24">
        <div
          className={`aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface md:aspect-[16/9] ${
            project.art === "inbox"
              ? "bg-[radial-gradient(120%_120%_at_15%_0%,rgba(255,77,0,0.16),transparent_65%)]"
              : "bg-[radial-gradient(120%_120%_at_85%_0%,rgba(78,80,255,0.16),transparent_65%)]"
          }`}
        >
          <PlaceholderShot variant={project.art} />
        </div>
      </Reveal>

      {/* Placeholder body */}
      <Reveal className="mx-auto mt-20 max-w-3xl md:mt-28">
        <div className="rounded-2xl border border-dashed border-line p-10 text-center md:p-16">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            In progress
          </p>
          <h2 className="mt-4 font-serif text-3xl italic md:text-4xl">
            The full story is being written.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            {project.art === "inbox"
              ? "This one becomes an interactive walkthrough — the original UI, each component change spotlighted and swapped live, with the rationale behind every decision."
              : "Problem framing, the natural-language creation flow, scheduled agents, and what changed for the businesses using them."}
          </p>
        </div>
      </Reveal>

      {/* Next project */}
      <div className="mt-24 border-t border-line pt-10 md:mt-32">
        <Link href={`/work/${next.slug}`} className="group flex items-center justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Next case study
            </p>
            <p className="mt-2 text-2xl font-medium tracking-tight transition-colors group-hover:text-accent md:text-4xl">
              {next.title}
            </p>
          </div>
          <span className="text-3xl transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
