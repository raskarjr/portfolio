import type { Metadata } from "next";
import Link from "next/link";
import { tiInter, tiPoppins } from "@/components/work/team-inbox/fonts";
import { Deck } from "@/components/work/team-inbox/deck";
import { OldInbox } from "@/components/work/team-inbox/old-ui";
import { Stage } from "@/components/work/team-inbox/stage";

export const metadata: Metadata = {
  title: "The Ship of Theseus, but it's an inbox",
  description:
    "Wati's Team Inbox, replaced one plank at a time — an interactive redesign story where you swap the components yourself.",
};

function TextSlide({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl text-xl leading-relaxed md:text-[1.75rem] md:leading-[1.55]">
      {children}
    </div>
  );
}

export default function TeamInboxPage() {
  return (
    <div className={`${tiPoppins.variable} ${tiInter.variable} flex h-dvh flex-col overflow-hidden`}>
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

      <Deck>
        {/* 01 — title */}
        <div className="max-w-4xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Wati · Team Inbox · 2024 — 25
          </p>
          <h1 className="mt-6 text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
            The Ship of Theseus,{" "}
            <span className="font-serif italic">but it&apos;s an inbox.</span>
          </h1>
          <p className="mt-12 font-mono text-xs uppercase tracking-widest text-muted">
            Press → to set sail
          </p>
        </div>

        {/* 02 — the paradox */}
        <TextSlide>
          <p>
            Somewhere around 75 AD, Plutarch wrote about a ship. Athens kept
            Theseus&apos;s galley seaworthy the obvious way — when a plank
            rotted, they swapped it. One here, one there, for centuries, until
            no original timber remained.
          </p>
          <p className="mt-8 text-muted">
            Philosophers have argued ever since:{" "}
            <em className="font-serif text-foreground">
              was it still the same ship?
            </em>
          </p>
        </TextSlide>

        {/* 03 — our ship */}
        <TextSlide>
          <p>
            This is that story, except the ship is a customer-support inbox,
            the sea is WhatsApp, and aboard are{" "}
            <strong className="font-medium">10,000 businesses</strong> who
            never asked for a new ship.
          </p>
        </TextSlide>

        {/* 04 — the honest setup */}
        <TextSlide>
          <p>
            Here&apos;s the thing: nobody was complaining. The old Team Inbox
            worked. It shipped replies all day, every day.
          </p>
          <p className="mt-8 text-muted">
            Which is exactly why a Grand Redesign was never going to happen —
            no mandate, no spare engineers, no appetite for anyone&apos;s
            Monday looking different from their Friday.
          </p>
        </TextSlide>

        {/* 05 — the method */}
        <TextSlide>
          <p>
            So the redesign happened the only way it could:{" "}
            <em className="font-serif">sideways.</em>
          </p>
          <p className="mt-8 text-muted">
            Whenever a feature touched a component, the component got rebuilt
            on the way through. No redesign sprint. No v2 launch. Just planks,
            replaced at sea.
          </p>
        </TextSlide>

        {/* 06 — the ship itself */}
        <div className="flex h-full w-full max-w-[1600px] flex-col">
          <p className="pb-3 text-center font-mono text-xs uppercase tracking-widest text-muted">
            Plank 00 / 06 — the original ship, every timber 2024-vintage
          </p>
          <div className="min-h-0 flex-1">
            <Stage frameClassName="overflow-hidden rounded-2xl border border-line shadow-2xl">
              <OldInbox />
            </Stage>
          </div>
          <p className="pt-3 text-center font-mono text-[11px] text-muted">
            You&apos;ll replace the planks yourself — the swaps are being
            rigged. Keep pressing →
          </p>
        </div>

        {/* 07 — epilogue tease */}
        <div className="max-w-3xl text-center">
          <p className="font-serif text-3xl italic md:text-4xl">
            By the last step, every plank is new. Is it the same inbox?
          </p>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted">
            The 10,000 businesses aboard never noticed the ship change. That
            was the point.
          </p>
          <p className="mt-16 font-mono text-xs uppercase tracking-widest text-muted">
            Six changes · being rigged
          </p>
        </div>
      </Deck>
    </div>
  );
}
