"use client";

import { AnimatePresence, motion } from "motion/react";
import { Deck } from "./deck";
import { OldInbox } from "./old-ui";
import { NewShell } from "./shell";
import { Stage } from "./stage";

/* ------------------------------------------------------------- slides --- */

function TextSlide({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl text-xl leading-relaxed md:text-[1.75rem] md:leading-[1.55]">
      {children}
    </div>
  );
}

const TEXT_SLIDES: React.ReactNode[] = [
  // 01 — title
  <div key="title" className="max-w-4xl text-center">
    <p className="font-mono text-xs uppercase tracking-widest text-accent">
      Wati · Team Inbox · 2024 — 25
    </p>
    <h1 className="mt-6 text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
      The Ship of Theseus, <span className="font-serif italic">but it&apos;s an inbox.</span>
    </h1>
    <p className="mt-12 font-mono text-xs uppercase tracking-widest text-muted">
      Press → to set sail
    </p>
  </div>,

  // 02 — the paradox
  <TextSlide key="paradox">
    <p>
      Somewhere around 75 AD, Plutarch wrote about a ship. Athens kept
      Theseus&apos;s galley seaworthy the obvious way — when a plank rotted,
      they swapped it. One here, one there, for centuries, until no original
      timber remained.
    </p>
    <p className="mt-8 text-muted">
      Philosophers have argued ever since:{" "}
      <em className="font-serif text-foreground">was it still the same ship?</em>
    </p>
  </TextSlide>,

  // 03 — our ship
  <TextSlide key="ship">
    <p>
      This is that story, except the ship is a customer-support inbox, the sea
      is WhatsApp, and aboard are{" "}
      <strong className="font-medium">10,000 businesses</strong> who never
      asked for a new ship.
    </p>
  </TextSlide>,

  // 04 — the honest setup
  <TextSlide key="setup">
    <p>
      Here&apos;s the thing: nobody was complaining. The old Team Inbox
      worked. It shipped replies all day, every day.
    </p>
    <p className="mt-8 text-muted">
      Which is exactly why a Grand Redesign was never going to happen — no
      mandate, no spare engineers, no appetite for anyone&apos;s Monday
      looking different from their Friday.
    </p>
  </TextSlide>,

  // 05 — the method
  <TextSlide key="method">
    <p>
      So the redesign happened the only way it could:{" "}
      <em className="font-serif">sideways.</em>
    </p>
    <p className="mt-8 text-muted">
      Whenever a feature touched a component, the component got rebuilt on the
      way through. No redesign sprint. No v2 launch. Just planks, replaced at
      sea.
    </p>
  </TextSlide>,
];

const EPILOGUE = (
  <div className="max-w-3xl text-center">
    <p className="font-serif text-3xl italic md:text-4xl">
      By the last step, every plank is new. Is it the same inbox?
    </p>
    <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted">
      The 10,000 businesses aboard never noticed the ship change. That was
      the point.
    </p>
    <p className="mt-16 font-mono text-xs uppercase tracking-widest text-muted">
      Seven planks · every one replaced at sea
    </p>
  </div>
);

/* -------------------------------------------------------- stage scene --- */

type StageStep = {
  /** Counter line above the ship */
  label: string;
  font: "poppins" | "inter";
  /** Plank 02 — swap the chat list items for the new component */
  newChatItem?: boolean;
  /** Plank 03 — swap the chat area header */
  newChatHeader?: boolean;
  /** Plank 04 — swap the conversation area */
  newConversation?: boolean;
  /** Plank 05 — swap the composer */
  newComposer?: boolean;
  /** Plank 06 — swap the contact info panel */
  newContactPanel?: boolean;
  /** Plank 07 — the finale: swap the whole shell (nav → header + rail + filter nav) */
  newShell?: boolean;
  /** Dim the whole ship behind the card (used when there's no focus region) */
  dim: boolean;
  /** Zoom the stage onto a region (stage coords) with a spotlight cutout */
  focus?: { x: number; y: number; w: number; h: number; zoom: number };
  card?: { title: string; body: string };
  /** center/bottom = over the ship; right/left = beside a focus region */
  cardPosition?: "center" | "bottom" | "right" | "left";
  hint?: string;
};

const STAGE_STEPS: StageStep[] = [
  {
    label: "Plank 00 / 07 — the original ship, every timber 2024-vintage",
    font: "poppins",
    dim: false,
    hint: "This is the inbox as it sailed. Press → to replace the first plank.",
  },
  {
    label: "Plank 01 / 07 — the typeface",
    font: "poppins",
    dim: true,
    card: {
      title: "Plank 01 · The typeface",
      body: "The first plank wasn’t a plank at all — it was every plank. Poppins had lettered the ship since launch, and a design-system refresh was about to touch every board at once.",
    },
  },
  {
    label: "Plank 01 / 07 — the typeface, replaced",
    font: "inter",
    dim: false,
    card: {
      title: "Plank 01 · The typeface — replaced",
      body: "Inter. Same sizes, same bones, every letter on the ship new overnight. The most total change of the whole redesign — and the one not a single crew caught.",
    },
    cardPosition: "bottom",
    hint: "Every letter above is already new. Press → for the next plank.",
  },
  {
    label: "Plank 02 / 07 — the chat list item",
    font: "inter",
    dim: false,
    // The selected conversation row: chat list x0..450, row y260..360 on stage
    focus: { x: 0, y: 260, w: 450, h: 100, zoom: 1.9 },
    card: {
      title: "Plank 02 · The chat list item",
      body: "Eight conversations, eight identical rows. They told you who was talking — not which channel, which team, or whether a bot was holding the wheel. This plank had to say more without getting louder.",
    },
    cardPosition: "right",
    hint: "Press → to swap the plank.",
  },
  {
    label: "Plank 02 / 07 — the chat list item, replaced",
    font: "inter",
    newChatItem: true,
    dim: false,
    // The new item runs taller (114px) — the spotlight stretches with it.
    focus: { x: 0, y: 260, w: 450, h: 114, zoom: 1.9 },
    card: {
      title: "Plank 02 · The chat list item — replaced",
      body: "Now every row carries its manifest: the channel it arrived on, the human — or bot — holding it, the team it belongs to, and a status that whispers instead of shouts. The whole list triages itself before you open a thing.",
    },
    cardPosition: "right",
    hint: "← un-swaps the plank. Press → for the next.",
  },
  {
    label: "Plank 03 / 07 — the chat area header",
    font: "inter",
    newChatItem: true,
    dim: false,
    // The chat area header: middle column x450..1520, y91..171 on stage
    focus: { x: 450, y: 91, w: 1070, h: 80, zoom: 1.6 },
    card: {
      title: "Plank 03 · The chat area header",
      body: "Eighty pixels of deck just to say who you were talking to. The SLA stopwatch took a whole porthole, and two gray dropdowns — Select Operator, Submit As — sat mid-deck like cargo nobody remembered loading.",
    },
    cardPosition: "bottom",
    hint: "Press → — 80 pixels are about to become 56.",
  },
  {
    label: "Plank 03 / 07 — the chat area header, replaced",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    dim: false,
    // The new header runs 56px — the spotlight tightens with it.
    focus: { x: 450, y: 91, w: 1070, h: 56, zoom: 1.6 },
    card: {
      title: "Plank 03 · The chat area header — replaced",
      body: "The same job in 56 pixels. The name leads, the stopwatch became a wristwatch, the conversation's status is one quiet dropdown, and a call is one tap. Everything that stayed aboard earned its berth.",
    },
    cardPosition: "bottom",
    hint: "← brings the stopwatch back. → sails on.",
  },
  {
    label: "Plank 04 / 07 — the conversation",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    dim: false,
    // The whole message deck, held bright while the rest dims — big
    // planks don't zoom, but they still get the spotlight.
    focus: { x: 450, y: 171, w: 1070, h: 842, zoom: 1 },
    card: {
      title: "Plank 04 · The conversation",
      body: "The busiest deck on the ship, dressed the plainest: every message sat in the same slab-sided bubble, and a stray bot avatar did all the work of saying who was actually talking. Status changes read like messages nobody sent.",
    },
    cardPosition: "left",
    hint: "Press → to re-bubble the deck.",
  },
  {
    label: "Plank 04 / 07 — the conversation, replaced",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    dim: false,
    // Same berth, same spotlight — the swap happens inside the frame.
    focus: { x: 450, y: 171, w: 1070, h: 842, zoom: 1 },
    card: {
      title: "Plank 04 · The conversation — replaced",
      body: "Outgoing messages now carry their own name-plate — who sent it, when, whether it landed — instead of leaning on an avatar to say so. System events dropped the bubble entirely and moved into a quiet lane of their own.",
    },
    cardPosition: "left",
    hint: "← puts the old bubbles back. → sails on.",
  },
  {
    // A breather at the halfway mark — pull the camera back, let the
    // whole ship read as one thing before the tools deck.
    label: "Planks 01–04 / 07 — replaced at sea. Nobody's noticed.",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    dim: false,
    hint: "The crew is still replying to customers. Press → — the composer's next.",
  },
  {
    label: "Plank 05 / 07 — the composer",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    dim: false,
    // The old composer bar: a small plank, so it gets the lean-in.
    focus: { x: 498, y: 1013, w: 946, h: 68, zoom: 1.6 },
    card: {
      title: "Plank 05 · The composer",
      body: "Five icons crammed into a single strip below the message box, a green Send button doing double duty as the only obviously interactive thing on the whole bar. It typed messages. It didn't teach you how.",
    },
    cardPosition: "center",
    hint: "Press → — this plank learns a shortcut.",
  },
  {
    label: "Plank 05 / 07 — the composer, replaced",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    newComposer: true,
    dim: false,
    // The new bar runs taller and full-width — the spotlight grows with it.
    focus: { x: 450, y: 989, w: 1070, h: 92, zoom: 1.6 },
    card: {
      title: "Plank 05 · The composer — replaced",
      body: "The placeholder itself teaches the shortcut — press / for quick replies — instead of hiding it in a menu. Same five actions, now grouped by what they touch, with a hairline where the grouping actually changes.",
    },
    cardPosition: "center",
    hint: "← unlearns the shortcut. Two planks left.",
  },
  {
    label: "Plank 06 / 07 — the contact panel",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    newComposer: true,
    dim: false,
    // The full right column, spotlit without zoom.
    focus: { x: 1520, y: 91, w: 400, h: 990, zoom: 1 },
    card: {
      title: "Plank 06 · The contact panel",
      body: "Eight fields and a tag list, all open, all the time — no way to collapse what you weren't looking at. A parameter list that never asked how much of it you actually needed on screen.",
    },
    cardPosition: "left",
    hint: "Press → to teach the panel to fold.",
  },
  {
    label: "Plank 06 / 07 — the contact panel, replaced",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    newComposer: true,
    newContactPanel: true,
    dim: false,
    focus: { x: 1520, y: 91, w: 400, h: 990, zoom: 1 },
    card: {
      title: "Plank 06 · The contact panel — replaced",
      body: "Sections now collapse — Tags and Notes start closed, since most chats don't need them open. Contact Info and Attributes stay expanded, and the ones with something to protect get a copy button right where you'd reach for it.",
    },
    cardPosition: "left",
    hint: "← unfolds it all again. One plank left — the big one.",
  },
  {
    label: "Plank 07 / 07 — the filter nav",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    newComposer: true,
    newContactPanel: true,
    dim: false,
    // Where filtering lived on the old ship: an "All" dropdown in the
    // search bar and a funnel button — that's it.
    focus: { x: 0, y: 91, w: 450, h: 125, zoom: 1.9 },
    card: {
      title: "Plank 07 · The filter nav",
      body: "1,250 conversations, and the whole art of finding one: an 'All' dropdown and a funnel icon. Channels, statuses, teams, your own queue — everything folded into two controls smaller than a stamp. The busiest navigation on the ship had nowhere to live.",
    },
    cardPosition: "right",
    hint: "Press → to raise a plank the old ship never had.",
  },
  {
    label: "Plank 07 / 07 — the filter nav, raised",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    newComposer: true,
    newContactPanel: true,
    newShell: true,
    dim: false,
    // Not a replacement — new timber. The hull re-lays around it and the
    // light lands on the new 215px column.
    focus: { x: 44, y: 44, w: 215, h: 1036, zoom: 1 },
    card: {
      title: "Plank 07 · The filter nav — raised",
      body: "Not a replacement — there was nothing to replace. A whole column of new timber: channels up top, then the ways a team actually carves up a day — active, assigned to me, unassigned — each one tap, always visible. The order of things took longer than the pixels. It's the plank customers wrote in about.",
    },
    cardPosition: "right",
    hint: "← lowers the new plank. → for the finished ship.",
  },
  {
    label: "Plank 07 / 07 — the hull, re-laid around it",
    font: "inter",
    newChatItem: true,
    newChatHeader: true,
    newConversation: true,
    newComposer: true,
    newContactPanel: true,
    newShell: true,
    dim: false,
    card: {
      title: "Plank 07 · The hull — re-laid",
      body: "Giving that column a berth meant moving the frame itself: the old top nav became a 44px header and an icon rail, and three columns became four. The last of the original timber went quietly — and not one of the 10,000 businesses filed a ticket.",
    },
    cardPosition: "bottom",
    hint: "That's every plank. Press → once more.",
  },
];

function StageScene({ step }: { step: number }) {
  const s = STAGE_STEPS[step];
  const fontVar =
    s.font === "inter" ? "var(--font-ti-inter)" : "var(--font-ti-poppins)";

  // Zoom the stage so the focus region lands centered — but clamp the
  // translation so the ship's edges never pull inside the frame (an
  // edge-hugging region would otherwise expose dead space behind it).
  const z = s.focus?.zoom ?? 1;
  const clamp = (v: number, lo: number, hi: number) =>
    Math.min(Math.max(v, lo), hi);
  const zoom = s.focus
    ? {
        x: clamp(960 - (s.focus.x + s.focus.w / 2) * z, 1920 - 1920 * z, 0),
        y: clamp(540 - (s.focus.y + s.focus.h / 2) * z, 1080 - 1080 * z, 0),
        scale: z,
      }
    : { x: 0, y: 0, scale: 1 };

  // A side card sits just beyond the zoomed region's right edge.
  const rightCardLeft = s.focus
    ? Math.min((s.focus.x + s.focus.w) * z + zoom.x + 56, 1920 - 420 - 40)
    : 1460;
  // ...or just short of its left edge, tucked over the dimmed deck.
  const leftCardLeft = s.focus
    ? Math.max(40, s.focus.x * z + zoom.x - 420 - 56)
    : 40;

  return (
    <div className="flex h-full w-full max-w-[1600px] flex-col">
      <p className="pb-3 text-center font-mono text-xs uppercase tracking-widest text-muted">
        {s.label}
      </p>
      <div className="min-h-0 flex-1">
        <Stage frameClassName="overflow-hidden rounded-2xl border border-line shadow-2xl">
          <div className="relative h-[1080px] w-[1920px] overflow-hidden">
            {/* Zoom layer — translates/scales the whole ship toward focus */}
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: "0 0" }}
              initial={false}
              animate={zoom}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* The ship. Keyed by its planks so every swap crossfades. */}
              <AnimatePresence initial={false}>
                <motion.div
                  key={`${s.font}-${s.newChatItem ? "p02" : ""}-${s.newChatHeader ? "p03" : ""}-${s.newConversation ? "p04" : ""}-${s.newComposer ? "p05" : ""}-${s.newContactPanel ? "p06" : ""}-${s.newShell ? "p07" : ""}`}
                  className="absolute inset-0"
                  style={{ ["--stage-font" as string]: fontVar }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {s.newShell ? (
                    <NewShell />
                  ) : (
                    <OldInbox
                      newChatItem={s.newChatItem}
                      newChatHeader={s.newChatHeader}
                      newConversation={s.newConversation}
                      newComposer={s.newComposer}
                      newContactPanel={s.newContactPanel}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Spotlight — dims everything except the focus region.
                  Lives in stage space so it zooms with the ship. */}
              <AnimatePresence>
                {s.focus && (
                  <motion.div
                    key="spotlight"
                    className="pointer-events-none absolute rounded-[6px]"
                    style={{ boxShadow: "0 0 0 9999px rgba(10, 16, 32, 0.5)" }}
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: 1,
                      left: s.focus.x,
                      top: s.focus.y,
                      width: s.focus.w,
                      height: s.focus.h,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* Full-ship dim (used by planks without a focus region) */}
            <motion.div
              className="pointer-events-none absolute inset-0 bg-black"
              initial={false}
              animate={{ opacity: s.dim ? 0.45 : 0 }}
              transition={{ duration: 0.4 }}
            />

            {/* Rationale card (stage space, so it scales with the ship) */}
            <AnimatePresence>
              {s.card && (
                <motion.div
                  key={s.card.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={
                    s.cardPosition === "right"
                      ? { left: rightCardLeft }
                      : s.cardPosition === "left"
                        ? { left: leftCardLeft }
                        : undefined
                  }
                  className={`absolute rounded-2xl border border-line bg-background p-10 shadow-2xl ${
                    s.cardPosition === "right" || s.cardPosition === "left"
                      ? "top-1/2 w-[420px] -translate-y-1/2"
                      : s.cardPosition === "bottom"
                        ? "bottom-[36px] left-1/2 w-[640px] -translate-x-1/2"
                        : "left-1/2 top-1/2 w-[640px] -translate-x-1/2 -translate-y-1/2"
                  }`}
                >
                  <p className="font-mono text-[15px] uppercase tracking-widest text-accent">
                    {s.card.title}
                  </p>
                  <p
                    className={`mt-5 leading-snug ${
                      s.cardPosition === "right" || s.cardPosition === "left"
                        ? "text-[21px]"
                        : "text-[26px]"
                    }`}
                  >
                    {s.card.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Stage>
      </div>
      <p className="pt-3 text-center font-mono text-[11px] text-muted">
        {s.hint ?? " "}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------ assembly --- */

const TOTAL = TEXT_SLIDES.length + STAGE_STEPS.length + 1;

export function TeamInboxCaseStudy() {
  const sectionKey = (i: number) =>
    i < TEXT_SLIDES.length
      ? `slide-${i}`
      : i < TEXT_SLIDES.length + STAGE_STEPS.length
        ? "stage"
        : "epilogue";

  const render = (i: number) => {
    if (i < TEXT_SLIDES.length) return TEXT_SLIDES[i];
    if (i < TEXT_SLIDES.length + STAGE_STEPS.length)
      return <StageScene step={i - TEXT_SLIDES.length} />;
    return EPILOGUE;
  };

  return <Deck count={TOTAL} sectionKey={sectionKey} render={render} />;
}
