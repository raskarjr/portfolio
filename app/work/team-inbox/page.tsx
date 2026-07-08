import type { Metadata } from "next";
import { tiInter, tiPoppins } from "@/components/work/team-inbox/fonts";
import { OldInbox } from "@/components/work/team-inbox/old-ui";
import { Stage } from "@/components/work/team-inbox/stage";

export const metadata: Metadata = {
  title: "Team Inbox, redesigned in the open",
  description:
    "The busiest screen in Wati, replaced one plank at a time — a Ship of Theseus redesign, told change by change.",
};

export default function TeamInboxPage() {
  return (
    <main className={`${tiPoppins.variable} ${tiInter.variable} mx-auto max-w-7xl px-5 pb-28 pt-36 md:px-8 md:pb-40 md:pt-44`}>
      <p className="font-mono text-xs uppercase tracking-widest text-muted">Case study · 01</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
        Team Inbox, redesigned in the open
      </h1>
      <p className="mt-6 max-w-2xl leading-relaxed text-muted">
        Staging preview — the old inbox, rebuilt in code, pixel-matched to the original. The
        walkthrough machinery comes next.
      </p>

      <div className="mt-14 overflow-hidden rounded-2xl border border-line shadow-2xl">
        <Stage>
          <OldInbox />
        </Stage>
      </div>
    </main>
  );
}
