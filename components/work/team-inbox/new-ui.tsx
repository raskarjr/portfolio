/* The new Wati Team Inbox, plank by plank. Rebuilt from the new-UI Figma
 * frame (3018:6376 "TI > BSUID + Number") — geometry from the saved node
 * tree, colors and icon SVGs pulled straight from Figma (verified 2026-07-09
 * against nodes 3018:6409/6441). Each plank ships as its own component so
 * the case study can swap them into the old hull one at a time.
 *
 * Plank 02 — the chat list item (nodes 3018:6409 tall / 3018:6441 compact),
 * adapted from the new 351px column to the old 450px berth: same paddings,
 * the preview just breathes more.
 *
 * Plank 03 — the chat area header (node 3018:6553), 56px against the old
 * 80px: same berth, the ends just spread wider (it's a justify-between
 * bar, so the 1070px hull only stretches the middle). */

const A = "/work/team-inbox/new";

/* ------------------------------------------------------------- palette --- */

type Chip = { label: string; fg: string; bg: string };

// Chip fills are Wati tokens: success-default #186d38 on brand-green-light
// #cdf4cf, and the teal/blue pairs below — Open, Pending and Closed all
// share the green pair in the source frame.
const CHIPS: Record<string, Chip> = {
  open: { label: "Open", fg: "#186d38", bg: "#cdf4cf" },
  pending: { label: "Pending", fg: "#186d38", bg: "#cdf4cf" },
  broadcast: { label: "Broadcast", fg: "#087d62", bg: "#d3f5ed" },
  solved: { label: "Solved", fg: "#005c99", bg: "#d3f4f5" },
  closed: { label: "Closed", fg: "#186d38", bg: "#cdf4cf" },
};

/* ---------------------------------------------------------------- icons --- */

// Contact avatars are the Figma "Avatars" component exports — the channel
// badge is baked into each 32px SVG.
const AVATAR_SRC = {
  whatsapp: `${A}/avatar-whatsapp.svg`,
  instagram: `${A}/avatar-instagram.svg`,
  messenger: `${A}/avatar-messenger.svg`,
};

function ChannelAvatar({ variant }: { variant: keyof typeof AVATAR_SRC }) {
  return (
    <img
      src={AVATAR_SRC[variant]}
      alt=""
      className="absolute left-[12px] top-[12px] h-[32px] w-[32px]"
    />
  );
}

/** Human agent — headset (mirrored in the source frame). */
function HeadsetIcon() {
  return <img src={`${A}/icon-headset.svg`} alt="" className="h-[16px] w-[16px] shrink-0 -scale-x-100" />;
}

/** Bot at the wheel. */
function BotIcon() {
  return <img src={`${A}/icon-chatbot.svg`} alt="" className="h-[16px] w-[16px] shrink-0" />;
}

/** Assigned-to-team hook arrow. */
function AssignArrow() {
  return <img src={`${A}/icon-hook.svg`} alt="" className="h-[12px] w-[12px] shrink-0" />;
}

/* ----------------------------------------------------- chat list item --- */

export type NewChatRow = {
  name: string;
  assignee: string;
  bot?: boolean;
  preview: string;
  chip: Chip;
  time: string;
  /** Team assignment — its presence makes the tall (114px) variant. */
  team?: string;
  avatar: keyof typeof AVATAR_SRC;
  selected?: boolean;
};

/** Plank 02 — the new chat list item, in the old hull's 450px column. */
export function NewChatListItem({ row, width = 450 }: { row: NewChatRow; width?: number }) {
  const h = row.team ? 114 : 92;
  const right = width - 12;
  return (
    <div
      className="absolute left-0 top-0"
      style={{ width, height: h, backgroundColor: row.selected ? "#ebf7f0" : "#fff" }}
    >
      {row.selected && <span className="absolute left-0 top-0 h-full w-[3px] bg-[#69e48e]" />}
      <ChannelAvatar variant={row.avatar} />

      {/* Name · assignee */}
      <div className="absolute left-[52px] top-[12px] flex h-[20px] items-center" style={{ width: right - 52 }}>
        <p className="text-[14px] font-bold leading-[20px] text-[#333]">{row.name}</p>
        <span className="mx-[10px] h-[6px] w-px bg-[rgba(27,29,28,0.4)]" />
        {row.bot ? <BotIcon /> : <HeadsetIcon />}
        <p className="ml-[4px] text-[14px] font-medium leading-[20px] text-[#888]">{row.assignee}</p>
      </div>

      {/* Message preview */}
      <p
        className="absolute left-[52px] top-[34px] overflow-hidden text-ellipsis whitespace-nowrap text-[14px] leading-[20px] text-[#333]"
        style={{ width: right - 52 }}
      >
        {row.preview}
      </p>

      {/* Status chip · time */}
      <span
        className="absolute left-[52px] top-[60px] flex h-[20px] items-center rounded-[4px] px-[6px] text-[12px] font-medium leading-[16px]"
        style={{ backgroundColor: row.chip.bg, color: row.chip.fg }}
      >
        {row.chip.label}
      </span>
      <p className="absolute top-[62px] text-[12px] leading-[16px] text-[#a1a1a1]" style={{ right: width - right }}>
        {row.time}
      </p>

      {/* Channel · team */}
      {row.team && (
        <div className="absolute top-[86px] flex h-[16px] items-center gap-[4px]" style={{ right: width - right }}>
          <img src={`${A}/icon-whatsapp-line.svg`} alt="" className="h-[16px] w-[16px]" />
          <p className="text-[12px] leading-[16px] text-[#353735]">{row.team}</p>
          <AssignArrow />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------- rows --- */

const NEW_CHAT_ROWS: NewChatRow[] = [
  { name: "Alison Parker", assignee: "Melvis", preview: "Got it. I’ve scheduled your consultation", chip: CHIPS.open, time: "9:10 PM", team: "Sales", avatar: "whatsapp", selected: true },
  { name: "Marcus Allen", assignee: "Bot", bot: true, preview: "Can you resend the invoice from last month?", chip: CHIPS.open, time: "10:11 AM", avatar: "instagram" },
  { name: "DDC91225R", assignee: "Arun", preview: "I’m unsure which membership plan fits my needs.", chip: CHIPS.broadcast, time: "11:12 PM", team: "Support", avatar: "whatsapp" },
  { name: "April Boyer", assignee: "Raven", preview: "Thanks for assisting me with the product demo!", chip: CHIPS.open, time: "12:13 PM", team: "Support", avatar: "whatsapp" },
  { name: "Karan Sharma", assignee: "Raven", preview: "I’d like to change my appointment time to Friday.", chip: CHIPS.open, time: "9:10 PM", avatar: "messenger" },
  { name: "Prateek Singh", assignee: "Raven", preview: "I’d like to change my appointment time to Friday.", chip: CHIPS.solved, time: "9:10 PM", avatar: "whatsapp" },
  { name: "Marcus Lee", assignee: "Eagle", preview: "I appreciate your quick responses to my questions.", chip: CHIPS.closed, time: "2:45 PM", team: "Support", avatar: "whatsapp" },
  { name: "Sofia Patel", assignee: "Fox", preview: "Your insights during the brainstorming session were valuable.", chip: CHIPS.open, time: "1:30 PM", team: "Support", avatar: "whatsapp" },
  { name: "Jared Kim", assignee: "Wolf", preview: "Thanks for your help with the project timelines.", chip: CHIPS.pending, time: "3:00 PM", team: "Planning", avatar: "whatsapp" },
];

/** The row stack, planked at their true Figma heights (114 tall / 92
 * compact), separated by the frame's bare 4px gap — no divider hairline.
 * `top`/`width` default to the old hull's berth (plank 02); the shell
 * finale passes the row stack's true native offset (88) and width (351). */
export function NewChatRows({ top: startTop = 169, width = 450 }: { top?: number; width?: number }) {
  let y = 0;
  return (
    <div className="absolute left-0 w-[450px]" style={{ top: startTop, width }}>
      {NEW_CHAT_ROWS.map((row) => {
        const top = y;
        const h = row.team ? 114 : 92;
        y += h + 4;
        return (
          <div key={row.name + row.time} className="absolute left-0" style={{ top, height: h + 4, width }}>
            <NewChatListItem row={row} width={width} />
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------- chat header --- */

/** Plank 03 — the new chat area header (node 3018:6553), in the old hull's
 * 1070px berth. 56px tall against the old 80: the SLA ring shrank to a
 * wristwatch, two dropdowns became one, and the name finally leads. */
export function NewChatHeader({ width = 1070 }: { width?: number }) {
  return (
    <div
      className="absolute left-0 top-0 flex h-[56px] items-center justify-between border-b border-[#e7e9e8] bg-white p-[12px]"
      style={{ width }}
    >
      {/* Left — who's talking, who's holding it */}
      <div className="flex items-center">
        <span className="flex h-[33.5px] w-[33.5px] items-center justify-center rounded-full border border-[#505451] bg-white">
          <img src={`${A}/header-headset.svg`} alt="" className="h-[15.3px] w-[12.4px]" />
        </span>
        <div className="ml-[7px] flex flex-col">
          <p className="text-[14px] font-bold leading-[20px] text-[#333]">John Melvis</p>
          <p className="text-[12px] leading-[16px] text-[#848a86]">Available</p>
        </div>
        <span className="ml-[7px] flex h-[34px] items-center rounded-[8.75px] bg-[#f7f7f7] px-[10px]">
          <img src={`${A}/header-chevron-down.svg`} alt="" className="h-[5.25px] w-[8.75px]" />
        </span>
        <span className="ml-[10.5px] flex h-[31.5px] w-[31.5px] items-center justify-center rounded-[8.75px] bg-[#f7f7f7]">
          <img src={`${A}/header-people.svg`} alt="" className="h-[14.25px] w-[15.75px]" />
        </span>
      </div>

      {/* Right — the SLA wristwatch, one status, quick actions */}
      <div className="flex items-center gap-[8px]">
        <div className="flex items-center gap-[3.5px]">
          <img src={`${A}/header-timer.svg`} alt="" className="h-[14.9px] w-[13.1px]" />
          <p className="text-[14px] font-medium leading-[20px] text-[#848a86]">12:39</p>
        </div>
        <div className="flex w-[79px] items-center justify-between rounded-[4px] border border-[#e7e9e8] bg-white px-[8px] py-[4px]">
          <p className="text-[14px] font-medium leading-[20px] text-[#353735]">Open</p>
          <img src={`${A}/header-chevron-select.svg`} alt="" className="h-[20px] w-[20px]" />
        </div>
        <div className="flex items-center gap-[4px]">
          <span className="flex items-center rounded-[8px] p-[4px]">
            <img src={`${A}/header-call.svg`} alt="" className="h-[16px] w-[16px]" />
          </span>
          <span className="flex h-[20px] w-[21px] items-center justify-center">
            <img src={`${A}/header-more.svg`} alt="" className="h-[3.4px] w-[13.1px] rotate-90" />
          </span>
          <img src={`${A}/header-panel.svg`} alt="" className="h-[20px] w-[20px]" />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------- conversation --- */

type NewMessage =
  | { kind: "out"; sender: string; time: string; text: string }
  | { kind: "in"; time: string; text: string }
  | { kind: "sys"; time: string; text: string };

// Loose message frames inside "Chat Area" (node 3018:6552) — no single
// "conversation" component, just five rows at a uniform 16px rhythm.
const NEW_MESSAGES: NewMessage[] = [
  { kind: "out", sender: "John Melvis", time: "6:51 PM", text: "We need a few more details from you." },
  { kind: "in", time: "7:05 PM", text: "Thanks for contacting CFI. We will respond soon" },
  { kind: "out", sender: "John Melvis", time: "7:05 PM", text: "How are you today? all good?" },
  { kind: "sys", time: "9:54 PM", text: "Status changed to Open by Ramesh" },
  { kind: "sys", time: "9:54 PM", text: "Chat is now assigned to Chatbot by Ramesh" },
];

/** Outgoing (agent) — green bubble, name-plate + double-check to its left. */
function NewOutgoingRow({ sender, time, text }: { sender: string; time: string; text: string }) {
  return (
    <div className="flex items-end justify-end gap-[8px]">
      <div className="flex items-center gap-[4px]">
        <p className="whitespace-nowrap text-[12px] font-medium text-[#666]">{sender}</p>
        <p className="whitespace-nowrap text-[12px] font-medium text-[#666]">{time}</p>
        <img src={`${A}/icon-check-double.svg`} alt="" className="h-[20px] w-[20px]" />
      </div>
      <div className="rounded-bl-[15px] rounded-br-[15px] rounded-tl-[15px] bg-[#dcf0e4] p-[16px]">
        <p className="whitespace-nowrap text-[14px] font-medium text-[#333]">{text}</p>
      </div>
    </div>
  );
}

/** Incoming (customer) — white bubble, timestamp trailing. */
function NewIncomingRow({ time, text }: { time: string; text: string }) {
  return (
    <div className="flex items-end gap-[8px]">
      <div className="rounded-bl-[15px] rounded-br-[15px] rounded-tr-[15px] bg-white p-[16px]">
        <p className="whitespace-nowrap text-[14px] font-medium text-[#333]">{text}</p>
      </div>
      <p className="whitespace-nowrap text-[12px] font-medium text-[#666]">{time}</p>
    </div>
  );
}

/** System event — centered between two hairlines, no bubble at all. */
function NewSystemRow({ time, text }: { time: string; text: string }) {
  return (
    <div className="flex items-center gap-[8px]">
      <span className="h-px flex-1 bg-[#e7e9e8]" />
      <div className="flex items-center gap-[4px]">
        <p className="whitespace-nowrap text-[12px] leading-[16px] text-[#505451]">{text}</p>
        <p className="whitespace-nowrap text-[10px] leading-[16px] text-[#848a86]">{time}</p>
      </div>
      <span className="h-px flex-1 bg-[#e7e9e8]" />
    </div>
  );
}

/** Plank 04 — the conversation area, in the old hull's 1070px berth (same
 * 80px top the header left behind — the messages don't move). Same 16px
 * inset and 16px rhythm as the source frame; the berth just gives the
 * bubbles more sea room either side. */
export function NewConversation({ width = 1070 }: { width?: number }) {
  return (
    <div className="absolute left-0 top-[80px] flex flex-col gap-[16px] p-[16px]" style={{ width }}>
      {NEW_MESSAGES.map((m, i) =>
        m.kind === "out" ? (
          <NewOutgoingRow key={i} sender={m.sender} time={m.time} text={m.text} />
        ) : m.kind === "in" ? (
          <NewIncomingRow key={i} time={m.time} text={m.text} />
        ) : (
          <NewSystemRow key={i} time={m.time} text={m.text} />
        ),
      )}
    </div>
  );
}

/* ------------------------------------------------------------ composer --- */

/** Plank 05 — the composer (node 3018:6642 "new input area"), in the old
 * hull's 1070px berth. The old composer sat at a fixed top offset inside a
 * 990px column; this one runs a few px taller (92 vs 68) so it anchors to
 * the column's bottom edge instead of pinning to the old top, the same way
 * a real flex layout would reflow it. */
export function NewComposer({ width = 1070 }: { width?: number }) {
  return (
    <div
      className="absolute bottom-0 left-0 flex flex-col gap-[8px] border-l border-r border-t border-[#e7e9e8] bg-white px-[12px] py-[8px]"
      style={{ width }}
    >
      <div className="flex items-center gap-[4px] py-[8px]">
        <p className="whitespace-nowrap text-[14px] font-normal leading-[20px] text-[#b7b9b7]">Type your message here or press</p>
        <span className="flex h-[20px] items-center rounded-[2px] border-b border-[#848a86] bg-[#f6f7f6] px-[8px] text-[14px] leading-[20px] text-[#505451]">/</span>
        <p className="whitespace-nowrap text-[14px] font-normal leading-[20px] text-[#b7b9b7]">key for quick replies.</p>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[12px]">
          <img src={`${A}/composer-chatbot.svg`} alt="" className="h-[20px] w-[20px]" />
          <img src={`${A}/icon-quick-reply.svg`} alt="" className="h-[20px] w-[20px]" />
          <img src={`${A}/icon-resume-template.svg`} alt="" className="h-[20px] w-[20px]" />
          <span className="h-[20px] w-px bg-[#e7e9e8]" />
          <img src={`${A}/icon-attach.svg`} alt="" className="h-[20px] w-[20px]" />
          <span className="h-[20px] w-px bg-[#e7e9e8]" />
          <img src={`${A}/icon-emoji.svg`} alt="" className="h-[20px] w-[20px]" />
          <img src={`${A}/icon-sticker.svg`} alt="" className="h-[20px] w-[20px]" />
        </div>
        <div className="flex items-center gap-[6px] rounded-[5px] bg-[#23a455] px-[10px] py-[6px]">
          <img src={`${A}/icon-whatsapp-send.svg`} alt="" className="h-[16px] w-[16px]" />
          <p className="text-[14px] font-semibold leading-[20px] text-white">Send</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------ contact panel --- */

type ContactRow = { label: string; value: string; copy?: boolean; info?: boolean };

const CONTACT_INFO_ROWS: ContactRow[] = [
  { label: "BSUID", value: "US.13491208655302741918", copy: true, info: true },
  { label: "Phone Number", value: "+1876543210", copy: true },
  { label: "Display name", value: "Marie Allen" },
  { label: "WhatsApp Username", value: "wa_username" },
  { label: "Source", value: "customer_initiated_chat_ig" },
];

const CONTACT_ATTR_ROWS: ContactRow[] = [
  { label: "tracking_url", value: "www.thisisit.com/tac..." },
  { label: "discount code", value: "HOLIDAY" },
];

function ContactRowLine({ row }: { row: ContactRow }) {
  return (
    <div className="flex w-full items-start gap-[8px]">
      <p className="w-[120px] shrink-0 text-[14px] leading-[20px] text-[#666]">{row.label}</p>
      <div className="flex flex-1 items-center gap-[4px]">
        <p className="text-[14px] font-medium leading-[20px] text-[#1b1d1c]">{row.value}</p>
        {row.copy && <img src={`${A}/icon-copy.svg`} alt="" className="h-[16px] w-[16px]" />}
        {row.info && <img src={`${A}/icon-info.svg`} alt="" className="h-[12px] w-[12px]" />}
      </div>
    </div>
  );
}

function SectionHeader({
  icon,
  label,
  action,
  expanded = true,
}: {
  icon: string;
  label: string;
  action?: React.ReactNode;
  expanded?: boolean;
}) {
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-[4px]">
        <img src={`${A}/${icon}`} alt="" className="h-[24px] w-[24px]" />
        <p className="text-[12px] font-semibold uppercase leading-[16px] tracking-[1px] text-[#353735]">{label}</p>
      </div>
      <div className="flex items-center gap-[8px]">
        {action}
        <img src={`${A}/icon-chevron-updown.svg`} alt="" className={`h-[16px] w-[16px] ${expanded ? "rotate-180" : ""}`} />
      </div>
    </div>
  );
}

/** Plank 06 — the contact info panel (node 3018:6671 "New contact info"),
 * in the old hull's 400px berth. Same section rhythm as the source: a
 * header, then four collapsible sections separated by hairlines — Contact
 * Info and Attributes start expanded, Tags and Notes start collapsed. */
export function NewContactPanel({ width = 400 }: { width?: number }) {
  return (
    <div className="absolute left-0 top-0 flex h-full flex-col gap-[12px] overflow-hidden bg-white py-[12px]" style={{ width }}>
      <div className="flex items-center gap-[8px] px-[12px]">
        <img src={`${A}/avatar-whatsapp.svg`} alt="" className="h-[32px] w-[32px]" />
        <p className="text-[14px] font-bold leading-[20px] text-[#353735]">Alison Parker</p>
      </div>
      <span className="h-px w-full bg-[#e7e9e8]" />

      <div className="flex flex-col gap-[8px] px-[12px]">
        <SectionHeader icon="icon-contact.svg" label="Contact info" />
        {CONTACT_INFO_ROWS.map((row) => (
          <ContactRowLine key={row.label} row={row} />
        ))}
      </div>
      <span className="h-px w-full bg-[#e7e9e8]" />

      <div className="flex flex-col gap-[12px] px-[12px]">
        <SectionHeader
          icon="icon-address-book.svg"
          label="Contact Attributes"
          action={<img src={`${A}/icon-edit.svg`} alt="" className="h-[16px] w-[16px]" />}
        />
        <div className="flex flex-col gap-[12px]">
          {CONTACT_ATTR_ROWS.map((row) => (
            <ContactRowLine key={row.label} row={row} />
          ))}
        </div>
      </div>
      <span className="h-px w-full bg-[#e7e9e8]" />

      <div className="px-[12px]">
        <SectionHeader icon="icon-price-tag.svg" label="Tags" expanded={false} />
      </div>
      <span className="h-px w-full bg-[#e7e9e8]" />

      <div className="px-[12px]">
        <SectionHeader icon="icon-task.svg" label="Notes" expanded={false} />
      </div>
    </div>
  );
}
