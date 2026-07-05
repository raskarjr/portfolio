"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useSpring, useReducedMotion } from "motion/react";
import { projects, type Project } from "@/lib/projects";
import { PlaceholderShot } from "@/components/placeholder-shot";
import { Reveal } from "@/components/reveal";

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovering, setHovering] = useState(false);
  const reduced = useReducedMotion();
  const cursorX = useSpring(0, { stiffness: 250, damping: 25 });
  const cursorY = useSpring(0, { stiffness: 250, damping: 25 });

  function onMouseMove(e: React.MouseEvent) {
    if (!ref.current || reduced) return;
    const rect = ref.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  }

  const tint =
    project.art === "inbox"
      ? "bg-[radial-gradient(120%_120%_at_15%_0%,rgba(255,77,0,0.16),transparent_65%)]"
      : "bg-[radial-gradient(120%_120%_at_85%_0%,rgba(78,80,255,0.16),transparent_65%)]";

  return (
    <Reveal>
      <Link
        ref={ref}
        href={`/work/${project.slug}`}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="group relative block cursor-none max-md:cursor-pointer"
      >
        {/* Visual */}
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface md:aspect-[16/9] ${tint}`}
        >
          <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]">
            <PlaceholderShot variant={project.art} />
          </div>

          {/* Cursor pill (desktop) */}
          <motion.div
            aria-hidden
            style={{ x: cursorX, y: cursorY }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
          >
            <motion.div
              animate={{ scale: hovering ? 1 : 0, opacity: hovering ? 1 : 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="-translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
            >
              View case ↗
            </motion.div>
          </motion.div>
        </div>

        {/* Meta */}
        <div className="mt-5 flex flex-col gap-3 md:mt-6 md:flex-row md:items-baseline md:justify-between">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-muted">
              {project.index}
            </span>
            <div>
              <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-accent md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                {project.tagline}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3 pl-8 md:flex-col md:items-end md:pl-0">
            <span className="font-mono text-xs text-muted">{project.year}</span>
            <span className="hidden gap-2 md:flex">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                >
                  {tag}
                </span>
              ))}
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
      <Reveal>
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Selected work
            </p>
            <h2 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">
              Featured{" "}
              <em className="font-serif italic">projects</em>
            </h2>
          </div>
          <span className="font-mono text-sm text-muted">
            ({String(projects.length).padStart(2, "0")})
          </span>
        </div>
      </Reveal>

      <div className="flex flex-col gap-20 md:gap-28">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
