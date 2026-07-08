import type { Metadata } from "next";
import Link from "next/link";
import { tiInter, tiPoppins } from "@/components/work/team-inbox/fonts";
import { OldInbox } from "@/components/work/team-inbox/old-ui";
import { Stage } from "@/components/work/team-inbox/stage";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "The Ship of Theseus, but it's an inbox",
  description:
    "Wati's Team Inbox, replaced one plank at a time — an interactive redesign story where you swap the components yourself.",
};

export default function TeamInboxPage() {
  return (
    <div className={`${tiPoppins.variable} ${tiInter.variable}`}>
      {/* Micro-chrome: this page has no site nav on purpose */}
      <header className="flex items-center justify-between px-5 pt-6 md:px-8">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-foreground"
        >
          ← raskar.in
        </Link>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Case study · 01
        </p>
      </header>

      {/* Prologue */}
      <section className="mx-auto max-w-3xl px-5 pt-24 md:pt-36">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Wati · Team Inbox · 2024 — 25
          </p>
          <h1 className="mt-6 text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            The Ship of Theseus,{" "}
            <span className="font-serif italic">but it&apos;s an inbox.</span>
          </h1>
        </Reveal>

        <Reveal className="mt-12 space-y-6 text-lg leading-relaxed md:mt-16">
          <p>
            Somewhere around 75 AD, Plutarch wrote about a ship. Athens kept
            Theseus&apos;s galley seaworthy the obvious way — when a plank
            rotted, they swapped it. One here, one there, for centuries, until
            no original timber remained. Philosophers have argued ever since
            about whether it was still the same ship.
          </p>
          <p>
            This is that story, except the ship is a customer-support inbox,
            the sea is WhatsApp, and aboard are{" "}
            <strong className="font-medium">10,000 businesses</strong> who
            never asked for a new ship.
          </p>
          <p className="text-muted">
            Because here&apos;s the thing: nobody was complaining. The old
            Team Inbox worked. It shipped replies all day, every day — which
            is exactly why a Grand Redesign was never going to happen. No
            mandate, no spare engineers, no appetite for anyone&apos;s Monday
            looking different from their Friday.
          </p>
          <p className="text-muted">
            So the redesign happened the only way it could:{" "}
            <em className="font-serif text-foreground">sideways.</em> Whenever
            a feature touched a component, the component got rebuilt on the
            way through. No redesign sprint. No v2 launch. Just planks,
            replaced at sea.
          </p>
        </Reveal>
      </section>

      {/* Handoff + stage */}
      <section className="mx-auto mt-24 max-w-[1400px] px-5 md:mt-32 md:px-8">
        <Reveal className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed">
            Below is the original ship, rebuilt in code — every plank
            2024-vintage. You&apos;ll be replacing them yourself, one
            arrow-press at a time.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div className="flex items-end justify-between pb-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Plank 00 / 06 — the original ship
            </p>
            <div className="flex gap-2">
              <button
                disabled
                aria-label="Previous change"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted opacity-40"
              >
                ←
              </button>
              <button
                disabled
                aria-label="Next change"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted opacity-40"
              >
                →
              </button>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line shadow-2xl">
            <Stage>
              <OldInbox />
            </Stage>
          </div>
          <p className="mt-3 text-center font-mono text-[11px] text-muted">
            The arrows work soon. The planks are still being numbered.
          </p>
        </Reveal>
      </section>

      {/* Epilogue — skeleton */}
      <section className="mx-auto max-w-3xl px-5 py-28 text-center md:py-40">
        <Reveal>
          <p className="font-serif text-2xl italic md:text-3xl">
            By the last step, every plank is new. Is it the same inbox?
          </p>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted">
            The 10,000 businesses aboard never noticed the ship change. That
            was the point.
          </p>
          <p className="mt-16 font-mono text-xs uppercase tracking-widest text-muted">
            Six changes · being rigged
          </p>
        </Reveal>
      </section>
    </div>
  );
}
