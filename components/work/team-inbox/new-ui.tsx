/* The new Wati Team Inbox, plank by plank. Rebuilt from the new-UI Figma
 * frame (3018:6376 "TI > BSUID + Number") — geometry from the saved node
 * tree, colors sampled off the design screenshot (Figma MCP was rate-limited;
 * re-verify exact fills when access returns). Each plank ships as its own
 * component so the case study can swap them into the old hull one at a time.
 *
 * Plank 02 — the chat list item (nodes 3018:6409 tall / 3018:6441 compact),
 * adapted from the new 351px column to the old 450px berth: same paddings,
 * the preview just breathes more. */

const A = "/work/team-inbox/new";

/* ------------------------------------------------------------- palette --- */

const GREEN = "#23a455";

type Chip = { label: string; fg: string; bg: string };

const CHIPS: Record<string, Chip> = {
  open: { label: "Open", fg: "#23a455", bg: "#cdf4cf" },
  broadcast: { label: "Broadcast", fg: "#21937a", bg: "#d3f5ed" },
  solved: { label: "Solved", fg: "#5099c4", bg: "#d3f4f5" },
  closed: { label: "Closed", fg: "#509767", bg: "#cdf4cf" },
};

const AVATARS = {
  green: { tint: "#ddf9db", main: GREEN },
  purple: { tint: "#e8e1ff", main: "#604fc6" },
  blue: { tint: "#cfeeff", main: "#1766d4" },
};

/* ---------------------------------------------------------------- icons --- */

/** Stylized contact mark: ring head + dome shoulders, plus a channel badge. */
function ChannelAvatar({
  variant,
  badge,
}: {
  variant: keyof typeof AVATARS;
  badge?: "whatsapp" | "instagram";
}) {
  const { tint, main } = AVATARS[variant];
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" className="absolute left-[12px] top-[12px]">
      <defs>
        <clipPath id={`av-${variant}`}>
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <circle cx="16" cy="16" r="16" fill={tint} />
      <g clipPath={`url(#av-${variant})`}>
        <circle cx="16" cy="12.5" r="4.6" fill="none" stroke={main} strokeWidth="3" />
        <path d="M6.5 28.5 C6.5 22 10.8 19 16 19 C21.2 19 25.5 22 25.5 28.5 Z" fill={main} />
      </g>
      {badge === "whatsapp" && (
        <g>
          <circle cx="25" cy="25" r="8" fill="white" />
          <image href={`${A}/icon-whatsapp.svg`} x="18.5" y="18.5" width="13" height="13" />
        </g>
      )}
      {badge === "instagram" && (
        <g>
          <circle cx="25" cy="25" r="8" fill="white" />
          <circle cx="25" cy="25" r="6.5" fill="#c844b4" />
          <rect x="21.7" y="21.7" width="6.6" height="6.6" rx="2" fill="none" stroke="white" strokeWidth="1.1" />
          <circle cx="25" cy="25" r="1.5" fill="none" stroke="white" strokeWidth="1.1" />
          <circle cx="27.2" cy="22.8" r="0.55" fill="white" />
        </g>
      )}
    </svg>
  );
}

/** Human agent — headset. */
function HeadsetIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0">
      <path d="M3.2 9.5 V7.8 a4.8 4.8 0 0 1 9.6 0 V9.5" fill="none" stroke="#666" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="2" y="8.7" width="3" height="4.4" rx="1.4" fill="#666" />
      <rect x="11" y="8.7" width="3" height="4.4" rx="1.4" fill="#666" />
      <path d="M12.8 12.9 a3.4 3.4 0 0 1 -3.2 2.1" fill="none" stroke="#666" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/** Bot at the wheel. */
function BotIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0">
      <circle cx="8" cy="2.4" r="1.1" fill="none" stroke="#666" strokeWidth="1.1" />
      <path d="M8 3.5 V5" stroke="#666" strokeWidth="1.1" />
      <rect x="2.8" y="5" width="10.4" height="7.6" rx="2.4" fill="none" stroke="#666" strokeWidth="1.3" />
      <circle cx="6.1" cy="8.8" r="1.05" fill="#666" />
      <circle cx="9.9" cy="8.8" r="1.05" fill="#666" />
    </svg>
  );
}

/** Assigned-to-team hook arrow. */
function AssignArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
      <path
        d="M10 1.8 V5 a2.6 2.6 0 0 1 -2.6 2.6 H3.4 M5.8 5.2 L3.2 7.6 L5.8 10"
        fill="none"
        stroke="#40c351"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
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
  avatar: keyof typeof AVATARS;
  badge?: "whatsapp" | "instagram";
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
      {row.selected && <span className="absolute left-0 top-0 h-full w-[3px] bg-[#23a455]" />}
      <ChannelAvatar variant={row.avatar} badge={row.badge} />

      {/* Name · assignee */}
      <div className="absolute left-[52px] top-[12px] flex h-[20px] items-center" style={{ width: right - 52 }}>
        <p className="text-[14px] font-semibold leading-[20px] text-[#333]">{row.name}</p>
        <span className="mx-[10px] h-[6px] w-px bg-[#d9d9d9]" />
        {row.bot ? <BotIcon /> : <HeadsetIcon />}
        <p className="ml-[4px] text-[14px] leading-[20px] text-[#666]">{row.assignee}</p>
      </div>

      {/* Message preview */}
      <p
        className="absolute left-[52px] top-[34px] overflow-hidden text-ellipsis whitespace-nowrap text-[14px] leading-[20px] text-[#666]"
        style={{ width: right - 52 }}
      >
        {row.preview}
      </p>

      {/* Status chip · time */}
      <span
        className="absolute left-[52px] top-[60px] flex h-[20px] items-center rounded-[5px] px-[8px] text-[12px] font-medium leading-[20px]"
        style={{ backgroundColor: row.chip.bg, color: row.chip.fg }}
      >
        {row.chip.label}
      </span>
      <p className="absolute top-[62px] text-[12px] leading-[16px] text-[#999]" style={{ right: width - right }}>
        {row.time}
      </p>

      {/* Channel · team */}
      {row.team && (
        <div className="absolute top-[86px] flex h-[16px] items-center gap-[4px]" style={{ right: width - right }}>
          <img src={`${A}/icon-whatsapp.svg`} alt="" className="h-[16px] w-[16px]" />
          <p className="text-[12px] leading-[16px] text-[#666]">{row.team}</p>
          <AssignArrow />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------- rows --- */

const NEW_CHAT_ROWS: NewChatRow[] = [
  { name: "Alison Parker", assignee: "Melvis", preview: "Got it. I’ve scheduled your consultation", chip: CHIPS.open, time: "9:10 PM", team: "Sales", avatar: "green", badge: "whatsapp", selected: true },
  { name: "Marcus Allen", assignee: "Bot", bot: true, preview: "Can you resend the invoice from last mon...", chip: CHIPS.open, time: "10:11 AM", avatar: "purple" },
  { name: "DDC91225R", assignee: "Arun", preview: "I’m unsure which membership plan fits my...", chip: CHIPS.broadcast, time: "11:12 PM", team: "Support", avatar: "green", badge: "whatsapp" },
  { name: "April Boyer", assignee: "Raven", preview: "Thanks for assisting me with the product...", chip: CHIPS.open, time: "12:13 PM", team: "Support", avatar: "green", badge: "whatsapp" },
  { name: "Karan Sharma", assignee: "Raven", preview: "I’d like to change my appointment time to...", chip: CHIPS.open, time: "9:10 PM", avatar: "blue", badge: "instagram" },
  { name: "Prateek Singh", assignee: "Raven", preview: "I’d like to change my appointment time to...", chip: CHIPS.solved, time: "9:10 PM", avatar: "green", badge: "whatsapp" },
  { name: "Marcus Lee", assignee: "Eagle", preview: "I appreciate your quick responses to my q...", chip: CHIPS.closed, time: "2:45 PM", team: "Support", avatar: "green", badge: "whatsapp" },
  { name: "Sofia Patel", assignee: "Fox", preview: "Your insights during the brainstorming se...", chip: CHIPS.open, time: "1:30 PM", team: "Support", avatar: "green", badge: "whatsapp" },
  { name: "Jared Kim", assignee: "Wolf", preview: "Thanks for your help with the project tim...", chip: CHIPS.open, time: "8:05 AM", team: "Support", avatar: "green", badge: "whatsapp" },
];

/** The old hull's row stack, re-planked: same berth (y169 in the old list),
 * new items flowing at their true Figma heights (114 tall / 92 compact,
 * 4px seam with a hairline between). */
export function NewChatRows() {
  let y = 0;
  return (
    <div className="absolute left-0 top-[169px] w-[450px]">
      {NEW_CHAT_ROWS.map((row) => {
        const top = y;
        const h = row.team ? 114 : 92;
        y += h + 4;
        return (
          <div key={row.name + row.time} className="absolute left-0 w-[450px]" style={{ top, height: h + 4 }}>
            <NewChatListItem row={row} />
            <span className="absolute bottom-[3px] left-0 h-px w-full bg-[#f0f0f0]" />
          </div>
        );
      })}
    </div>
  );
}
