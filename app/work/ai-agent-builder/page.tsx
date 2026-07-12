import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProject, projects } from "@/lib/projects";
import { Reveal } from "@/components/reveal";

const project = getProject("ai-agent-builder")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.tagline,
};

/* ---------------------------------------------------------------- */
/* Local building blocks                                            */
/* ---------------------------------------------------------------- */

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
      {children}
    </p>
  );
}

function Chapter({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-24 md:mt-36">
      <Reveal>
        <Kicker>{kicker}</Kicker>
        <h2 className="mt-3 max-w-2xl text-3xl font-medium tracking-tight md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}

function Prose({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={`mt-8 max-w-2xl space-y-5 leading-relaxed text-muted ${className}`}>
      {children}
    </Reveal>
  );
}

function Figure({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <Reveal className="mt-10">
      <figure>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <Image
            src={src}
            alt={alt}
            width={2880}
            height={1800}
            priority={priority}
            className="w-full"
            sizes="(min-width: 1280px) 1152px, 100vw"
          />
        </div>
        <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
          {caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <Reveal className="mt-12">
      <blockquote className="border-l-2 border-accent pl-6 md:pl-8">
        <p className="max-w-xl font-serif text-2xl italic leading-snug md:text-3xl">
          {children}
        </p>
      </blockquote>
    </Reveal>
  );
}

/* ---------------------------------------------------------------- */
/* Page                                                              */
/* ---------------------------------------------------------------- */

export default function InternalAgentsCaseStudy() {
  const next =
    projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-28 pt-36 md:px-8 md:pb-40 md:pt-44">
      {/* ---------------------------------------------------------- */}
      {/* Title                                                       */}
      {/* ---------------------------------------------------------- */}
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Case study · {project.index}
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
          Internal Agents —{" "}
          <em className="font-serif italic text-muted">
            a workforce, not another dashboard
          </em>
        </h1>
      </Reveal>

      {/* Background block */}
      <Reveal className="mt-14 md:mt-20">
        <div className="grid gap-10 rounded-2xl border border-line bg-surface/75 p-8 backdrop-blur-md md:grid-cols-[1fr_2fr] md:gap-16 md:p-12">
          <div className="flex flex-col gap-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 font-serif text-2xl italic text-accent">
              W
            </div>
            <dl className="space-y-5">
              {[
                ["Company", project.company],
                ["Role", project.role],
                ["Timeline", project.timeline],
                ["Team", project.team],
                ["Status", "Direction aligned · in development"],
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

      {/* ---------------------------------------------------------- */}
      {/* 01 · The inversion                                          */}
      {/* ---------------------------------------------------------- */}
      <Chapter kicker="01 · The problem" title="Every business has to learn Wati.">
        <Prose>
          <p>
            Wati puts thousands of businesses on WhatsApp. For most of them, the
            product <em className="text-foreground">is</em> the Team Inbox — the
            owner or a tiny team lives in it all day, answering customers,
            spotting hot leads by eye, catching escalations when they happen to
            scroll past them. Nothing surfaces itself. The software holds the
            data; the human does the noticing.
          </p>
          <p>
            The bet behind this project: flip who learns whom. Instead of the
            business learning our UI, AI agents read every customer
            conversation, learn what the business needs — ready-to-buy signals,
            delivery complaints, SLA breaches — and hand back only the
            decisions that need a human. Don&apos;t babysit the inbox. Read the
            handoffs. Hire agents, not headcount.
          </p>
        </Prose>
      </Chapter>

      {/* ---------------------------------------------------------- */}
      {/* 02 · The trailer                                            */}
      {/* ---------------------------------------------------------- */}
      <Chapter kicker="02 · The spark" title="The CEO handed us a movie trailer.">
        <Prose>
          <p>
            It started with our CEO vibe-coding on a weekend — exploring what a
            customer data platform (CDP) built from WhatsApp conversations
            could power. What came back was a single HTML file: a fictional
            skincare merchant, a full &ldquo;Workforce OS,&rdquo; and a
            one-line thesis in the header —{" "}
            <em className="text-foreground">
              &ldquo;Decisions your workforce needs you on. Everything else is
              handled.&rdquo;
            </em>
          </p>
          <p>
            It nailed things we kept: the handoff as the atomic unit of agent
            output, evidence before recommendation, an{" "}
            <em className="text-foreground">Always do this</em> button that
            turns a one-off approval into standing automation. And it
            overreached in ways that mattered: fantasy data, a standalone
            product that replaces Wati instead of living in it, and
            customer-facing AI personas with names and voices — the maximal
            version of everything.
          </p>
        </Prose>

        <Figure
          src="/work/internal-agents/ceo-handoffs.png"
          alt="The CEO's Workforce OS concept — a handoff queue sorted by impact"
          caption="The origin artifact — the CEO's vibe-coded concept. A handoff queue sorted by impact: evidence table, recommendation, then Send & escalate / Edit first / Snooze / Always do this."
          priority
        />
        <Figure
          src="/work/internal-agents/ceo-hire.png"
          alt="The concept's Hire modal offering two worker classes: customer-facing Agents and backstage Watchers"
          caption="The concept's hiring taxonomy: customer-facing Agents with a persona and voice, and backstage Watchers that customers never see. Remember this split — it becomes the most important scope decision in the project."
        />

        <Prose>
          <p>
            Here&apos;s what made it hard: five people were now in the room —
            the CEO, the Head of Product, a Staff PM, my design manager, and
            me. And &ldquo;AI agents&rdquo; turned out to be a Rorschach test.
            Everyone looked at the same two words and saw a different product:
            an autopilot, an analyst, a chatbot with extra steps, a rules
            engine with better marketing. The heavy lifting of design and
            thinking was mine to do — and job one wasn&apos;t pixels. It was
            getting five people to watch the same movie.
          </p>
          <p>
            My method for that is always the same: stop debating abstractions,
            build the thing with real data, and let everyone react to
            something concrete.
          </p>
        </Prose>
      </Chapter>

      {/* ---------------------------------------------------------- */}
      {/* 03 · Signals in the inbox                                   */}
      {/* ---------------------------------------------------------- */}
      <Chapter
        kicker="03 · First build"
        title="Fold the agents into the inbox they already trust."
      >
        <Prose>
          <p>
            My first answer optimized for adoption. Our businesses land in
            Team Inbox and stay there — so meet them exactly where they are. I
            rebuilt the inbox pixel-for-pixel in code and threaded the CDP
            through it: a new <em className="text-foreground">Signals</em>{" "}
            filter group alongside the filters they already use, signal chips
            on every chat row, and the intelligence the agents extract sitting
            one click away on the contact.
          </p>
        </Prose>

        <Figure
          src="/work/internal-agents/iter2-inbox.png"
          alt="Team Inbox rebuilt with signal chips on chat rows"
          caption="Team Inbox, rebuilt in code with the CDP woven in. Every chat row carries its extracted signals — Ready to buy, Evaluating, product interest — and a key-facts strip rides above the composer."
        />
        <Figure
          src="/work/internal-agents/iter2-signals.png"
          alt="The Signals filter showing the Ready-to-buy agent's evidence card above the filtered chat list"
          caption="Signals as a filter group. Selecting Ready to buy filters the inbox and the responsible agent introduces its work: “I have identified 32 hot leads… roughly ₹47,000 in pipeline.”"
        />
        <Figure
          src="/work/internal-agents/iter2-contact360.png"
          alt="Contact 360 showing a narrative summary, journey stepper, and product interest for one contact"
          caption="Contact 360 — the CDP made visible. A narrative summary in plain language, a journey stepper from Inquiry to Converted, urgency and recovery states, and product interest with mention counts."
        />

        <Prose>
          <p>
            There was also a Workforce section — an overview of what the
            agents read, found, and surfaced, plus a feed where each agent
            reports in first person. Two details here I&apos;d defend in any
            design review:
          </p>
          <p>
            <strong className="font-medium text-foreground">
              Signal precision, measured by your dismissals.
            </strong>{" "}
            The agents grade themselves by how often the human throws their
            findings away — accountability built from a gesture the user
            already makes naturally. And{" "}
            <strong className="font-medium text-foreground">
              Make this an Agent
            </strong>{" "}
            on every notable moment: suggestions born from evidence, never from
            a template gallery.
          </p>
        </Prose>

        <Figure
          src="/work/internal-agents/iter2-workforce-overview.png"
          alt="Workforce overview with weekly digest metrics including signal precision measured by dismissals"
          caption="The weekly digest. Bottom-right metric: “Signal precision 92%, above 85% gate — measured by your dismissals.” Notable moments end with “Make this an Agent →”."
        />
        <Figure
          src="/work/internal-agents/iter2-agent-feed.png"
          alt="Agent feed with first-person narrative reports from each agent"
          caption="The agent feed. Each agent reports in first person — “This week I scanned 1,247 messages… 3 borderline messages were left in your inbox but flagged for you to check.” Honest about its own uncertainty."
        />

        <Reveal className="mt-10">
          <a
            href="https://wati-cdp-team-inbox.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface/75 px-6 py-4 transition-colors hover:border-accent/40"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-sm font-medium">
              This build is live — click through it yourself
            </span>
            <span className="font-mono text-xs text-muted transition-transform duration-300 group-hover:translate-x-1">
              wati-cdp-team-inbox.vercel.app ↗
            </span>
          </a>
        </Reveal>
      </Chapter>

      {/* ---------------------------------------------------------- */}
      {/* 04 · Too conservative                                       */}
      {/* ---------------------------------------------------------- */}
      <Chapter kicker="04 · The turn" title="“Too conservative.”">
        <Prose>
          <p>
            The CEO&apos;s verdict on that build was two words, and he was
            right. Everything correct about it was also what killed it: filed
            between <em className="text-foreground">Unread</em> and{" "}
            <em className="text-foreground">Favourites</em>, the agents read
            as one more inbox feature. Nothing about a filter row says{" "}
            <em className="text-foreground">
              employees working for you around the clock
            </em>
            . The concept died of modesty.
          </p>
          <p>
            This was the most useful disagreement of the project. I was
            optimizing adoption; he was optimizing conviction. He was right
            about what the product needed to be. I still believed I was right
            about where it needed to live. Both things turned out to be true —
            but proving that took two more builds.
          </p>
        </Prose>
        <PullQuote>
          Shrink an idea to fit inside an existing mental model, and you
          teach users it was never a big idea at all.
        </PullQuote>
      </Chapter>

      {/* ---------------------------------------------------------- */}
      {/* 05 · The dedicated surface                                  */}
      {/* ---------------------------------------------------------- */}
      <Chapter
        kicker="05 · Second build"
        title="Give the workforce a home of its own."
      >
        <Prose>
          <p>
            So I went the other way: a dedicated Workforce surface where the
            concept could be full-size. No dashboard to configure — you talk
            to it. The composer is the front door: describe the outcome you
            want, and the agent creation flow asks about goals, not settings —{" "}
            <em className="text-foreground">
              &ldquo;What do you want to achieve with this agent?&rdquo;
            </em>{" "}
            The answer quietly decides which actions the agent is allowed to
            offer you later. Permissions derived from intent, not from a
            settings page.
          </p>
          <p>
            The most consequential decision here was scoping. The CEO&apos;s
            concept had two worker classes — customer-facing personas and
            backstage watchers. We shipped the ladder&apos;s bottom rung
            first:{" "}
            <strong className="font-medium text-foreground">
              watchers only
            </strong>
            . An agent that reads and reports can earn trust; an agent that
            talks to your customers has to have already earned it.
          </p>
        </Prose>

        <Figure
          src="/work/internal-agents/final-standalone-home.png"
          alt="The dedicated Workforce surface — a conversational home with a composer and daily digest"
          caption="The dedicated surface. Ask Wati, Handoffs, Agents — and a composer as the front door. Real tenant signal profiles from our discovery study drove every suggestion; a suggestion that couldn't cite the tenant's own data didn't get to exist."
        />

        <Prose>
          <p>
            This build got the team aligned — everyone could finally point at
            the same screens — and it carried a flaw I could feel while using
            it: the workforce now lived on a page you had to{" "}
            <em className="text-foreground">choose to visit</em>. The
            businesses we serve don&apos;t visit pages. They live in the
            inbox. I had built a beautiful office nobody would walk to.
          </p>
        </Prose>
      </Chapter>

      {/* ---------------------------------------------------------- */}
      {/* 06 · The drawer                                             */}
      {/* ---------------------------------------------------------- */}
      <Chapter
        kicker="06 · The synthesis"
        title="A workforce isn't a destination. It travels with you."
      >
        <Prose>
          <p>
            The final architecture keeps the concept full-size and brings it
            back to where the user already is: Workforce becomes a drawer,
            summoned from anywhere in Wati, overlaying the Team Inbox instead
            of replacing it or hiding inside it. The app literally opens on
            Team Inbox now — and the workforce is one click away, aware of
            what you&apos;re looking at. Open it over the inbox and its
            starter prompts are about the inbox:{" "}
            <em className="text-foreground">
              &ldquo;Which conversations need a response now?&rdquo;
            </em>
          </p>
        </Prose>

        <Figure
          src="/work/internal-agents/final-drawer-open.png"
          alt="The Workforce drawer opening over Team Inbox with context-aware starter prompts"
          caption="The drawer over Team Inbox. A context badge on the composer knows where you're standing; the model picker and the plus menu stay out of the way until asked for."
        />
        <Figure
          src="/work/internal-agents/final-agent-thread.png"
          alt="An agent thread in the expanded drawer showing a handoff with urgent requests and per-item actions"
          caption="Expanded: the agent roster and one agent's thread. Runs land as handoffs — what I scanned, what needs you — with per-item actions. Fire one manually and only then does “Always do this” offer to automate it."
        />

        <Prose>
          <p>
            The trust ladder runs through everything here. A watcher reads and
            reports. Its handoffs offer only the actions you asked for at
            creation. Every action fires manually before{" "}
            <em className="text-foreground">Always do this</em> ever appears.
            And when an agent misbehaves, control is legible, not buried: its
            instructions are plain English you can read and edit, its schedule
            and model are one dialog away, and pausing it is a single toggle.
          </p>
        </Prose>

        <Figure
          src="/work/internal-agents/final-edit-agent.png"
          alt="The Edit agent dialog with a status toggle, editable plain-language instructions, and avatar shuffle"
          caption="Every agent's instructions are readable, editable English — no black box. Status toggle to pause, schedule and model per agent, delete with confirmation. When the agent is wrong, you can see exactly what it was told."
        />
      </Chapter>

      {/* ---------------------------------------------------------- */}
      {/* 07 · The employee illusion                                  */}
      {/* ---------------------------------------------------------- */}
      <Chapter
        kicker="07 · The details"
        title="If you call it a workforce, it has to feel employed."
      >
        <Prose>
          <p>
            The metaphor only holds if the details do. Every agent gets a
            face — a pixel-art avatar you shuffle until it feels like yours —
            because you delegate to <em className="text-foreground">someone</em>,
            not to a config object. Runs take visible time: the agent
            announces what it&apos;s scanning before results land, because
            work that appears instantly reads as a database query, not as
            work. Reports are written in first person, and the roster shows
            one row per agent — like employees reporting in — with an agent
            whose newest run came back clean allowed to stop nagging you about
            last week.
          </p>
          <p>
            None of this is decoration. Each detail carries the same argument
            the architecture makes: these are workers you hired, and workers
            answer to you.
          </p>
        </Prose>
      </Chapter>

      {/* ---------------------------------------------------------- */}
      {/* 08 · Where it stands                                        */}
      {/* ---------------------------------------------------------- */}
      <Chapter kicker="08 · Outcome" title="What building it bought us.">
        <Prose>
          <p>
            Three working prototypes did what no deck had managed: five people
            with five different definitions of &ldquo;AI agents&rdquo;
            converged on one product. The CEO signed off on the direction —
            the same direction he&apos;d once called too conservative, now at
            the scale he was arguing for all along. The prototype ended the
            debate.
          </p>
          <p>
            What&apos;s deliberately still open: undo on fired actions and a
            designed failure state for a wrong agent — the next rung of the
            trust work — and a live pilot to put real adoption numbers behind
            the design. This page will grow those numbers when they exist;
            I&apos;d rather show you an honest work-in-progress than a
            metrics slide I invented.
          </p>
        </Prose>

        <Reveal className="mt-12">
          <p className="max-w-2xl border-t border-line pt-6 font-mono text-[11px] leading-relaxed text-muted">
            All three prototypes were designed and built by me in code
            (Next.js + Tailwind + Motion). Every business, contact, and number
            shown is fictional demo data. The origin concept is shown as
            shared internally by Wati&apos;s CEO — the starting gun for this
            work, not its output.
          </p>
        </Reveal>
      </Chapter>

      {/* Next project */}
      <div className="mt-24 border-t border-line pt-10 md:mt-32">
        <Link
          href={`/work/${next.slug}`}
          className="group flex items-center justify-between"
        >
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
