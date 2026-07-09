import type { Metadata } from "next";
import Link from "next/link";
import { tiInter, tiPoppins } from "@/components/work/team-inbox/fonts";
import { TeamInboxCaseStudy } from "@/components/work/team-inbox/case-study";

export const metadata: Metadata = {
  title: "The Ship of Theseus, but it's an inbox",
  description:
    "Wati's Team Inbox, replaced one plank at a time — an interactive redesign story where you swap the components yourself.",
};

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

      <TeamInboxCaseStudy />
    </div>
  );
}
