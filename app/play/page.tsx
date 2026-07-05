import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Play",
  description: "Personal experiments, side projects, and things built for fun.",
};

const slots = [
  { tint: "bg-accent/10", emoji: "🧪" },
  { tint: "bg-[#4e50ff]/10", emoji: "🎛️" },
  { tint: "bg-[#00a656]/10", emoji: "🕹️" },
  { tint: "bg-[#e5a800]/10", emoji: "✏️" },
];

export default function PlayPage() {
  return (
    <>
      <PageHeader
        label="Play"
        title="Serious about"
        titleAccent="fun."
        intro="Side projects, experiments, and prototypes built for no reason other than curiosity. This shelf is being stocked — the first pieces arrive soon."
      />

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
        <div className="grid gap-6 sm:grid-cols-2">
          {slots.map((slot, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div
                className={`group flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-line ${slot.tint} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-1 hover:scale-[0.99]`}
              >
                <span className="text-4xl transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6">
                  {slot.emoji}
                </span>
                <p className="font-mono text-xs uppercase tracking-widest text-muted">
                  Coming soon
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
