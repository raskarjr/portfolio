import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Write",
  description:
    "Notes on product design, design systems, and designing with AI.",
};

const upcoming = [
  {
    title: "Designing with AI, not around it",
    note: "Draft in progress",
  },
  {
    title: "What a machine-readable design system actually buys you",
    note: "Draft in progress",
  },
  {
    title: "Function first, form always",
    note: "Outline",
  },
];

export default function WritePage() {
  return (
    <>
      <PageHeader
        label="Write"
        title="Thinking out"
        titleAccent="loud."
        intro="Notes on product design, design systems, and building with AI. Published pieces will live here — the first ones are on their way."
      />

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
        <div className="border-t border-line">
          {upcoming.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.06}>
              <div className="group flex items-baseline justify-between gap-6 border-b border-line py-8 md:py-10">
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-medium tracking-tight text-muted transition-colors md:text-3xl">
                    {post.title}
                  </h2>
                </div>
                <span className="shrink-0 rounded-full border border-dashed border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {post.note}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
