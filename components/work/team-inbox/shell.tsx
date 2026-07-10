/* Plank 07 — the finale. Not a component swap like planks 02–06: the
 * whole hull re-columns. The old top nav (90px bar, node 3023:1386) is
 * gone; in its place a 44px global header, a 44px icon rail, and a new
 * 215px filter nav — the three-column ship (450/1070/400) becomes four
 * (44 rail + 215 filter nav + 351 chat list + 915 chat area + 383
 * contact panel). Built from new-UI frame 3018:6376: Global Header
 * 3018:6782, left rail 3018:6813, filter nav 3018:6382, chat list header
 * 3018:6401. Every plank swapped by this point (02–06) is reused here at
 * its true native width instead of the old berth it was adapted into. */

import { NewChatHeader, NewChatRows, NewComposer, NewContactPanel, NewConversation } from "./new-ui";

const S = "/work/team-inbox/new/shell";

/* --------------------------------------------------------- global header --- */

function ShellGlobalHeader() {
  return (
    <div className="absolute left-0 top-0 flex h-[44px] w-[1920px] items-center justify-between border-b border-[#e7e9e8] bg-white">
      <div className="flex items-center gap-[8px] px-[12px] py-[6px]">
        <img src={`${S}/logomark.svg`} alt="" className="h-[32px] w-[32px]" />
        <img src={`${S}/logotype.svg`} alt="" className="h-[15.8px] w-[43.3px]" />
      </div>
      <div className="flex h-full items-center gap-[8px] pr-[12px]">
        <p className="text-[14px] font-semibold leading-[20px] text-[#23a455]">Quick start</p>
        <span className="h-[16px] w-px bg-[#e7e9e8]" />
        <span className="flex items-center rounded-full border border-[#23a455] px-[12px] py-[4px] text-[12px] font-semibold leading-[16px] text-[#23a455]">
          Book a Demo
        </span>
        <img src={`${S}/bell.svg`} alt="" className="h-[20px] w-[20px]" />
        <span className="h-[16px] w-px bg-[#e7e9e8]" />
        <img src={`${S}/megaphone.svg`} alt="" className="h-[20px] w-[20px]" />
        <span className="h-[16px] w-px bg-[#e7e9e8]" />
        <img src={`${S}/person.svg`} alt="" className="h-[20px] w-[20px]" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ left rail --- */

const RAIL_ICONS = [
  "nav-megaphone",
  "nav-inbox",
  "nav-people",
  "nav-org",
  "nav-cart",
  "nav-cursor",
  "nav-chart",
  "nav-plug",
  "nav-settings",
];

function ShellLeftRail() {
  return (
    <div className="absolute left-0 top-[44px] flex h-[1036px] w-[44px] flex-col items-center border-r border-[#e7e9e8] bg-white pt-[4px]">
      {RAIL_ICONS.map((icon, i) => (
        <div
          key={icon}
          className={`flex w-full items-center justify-center py-[12px] ${
            i === 1 ? "border-l-4 border-[#23a455] bg-[#ebf7f0]" : ""
          }`}
        >
          <img src={`${S}/${icon}.svg`} alt="" className="h-[20px] w-[20px]" />
        </div>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------- filter nav --- */

type FilterRow = { icon?: string; label: string; chevron?: boolean; selected?: boolean };

const CHANNEL_ROWS: FilterRow[] = [
  { icon: "channel-all", label: "All Channels", selected: true },
  { icon: "channel-whatsapp", label: "WhatsApp", chevron: true },
  { icon: "channel-instagram", label: "Instagram" },
  { icon: "channel-messenger", label: "Messenger" },
  { icon: "channel-call", label: "WhatsApp Calls" },
];

const CHAT_FILTER_ROWS: FilterRow[] = [
  { label: "All chats", selected: true },
  { label: "Active chats" },
  { label: "Assigned to me" },
  { label: "Unassigned" },
];

function FilterRowLine({ row }: { row: FilterRow }) {
  return (
    <div
      className="flex h-[30px] w-full items-center gap-[4px] rounded-[8px] p-[6px]"
      style={{ backgroundColor: row.selected ? "#ebf7f0" : "transparent" }}
    >
      <div className="flex flex-1 items-center gap-[4px]">
        {row.icon && <img src={`${S}/${row.icon}.svg`} alt="" className="h-[16px] w-[16px]" />}
        <p className="flex-1 text-[14px] leading-[20px] text-[#1b1d1c]">{row.label}</p>
      </div>
      {row.chevron && <img src={`${S}/chevron-12.svg`} alt="" className="h-[12px] w-[12px]" />}
    </div>
  );
}

function ShellFilterNav() {
  return (
    <div className="absolute left-[44px] top-[44px] flex h-[1036px] w-[215px] flex-col border-r border-[#e7e9e8] bg-white">
      <div className="flex items-center justify-between border-b border-[#e7e9e8] p-[16px]">
        <p className="text-[14px] font-bold leading-[20px] text-[#353735]">Team Inbox</p>
        <img src={`${S}/settings.svg`} alt="" className="h-[16px] w-[16px]" />
      </div>
      <div className="flex flex-col gap-[2px] border-b border-[#e7e9e8] px-[12px] py-[4px]">
        <div className="flex h-[28px] w-full items-center gap-[4px] py-[6px]">
          <img src={`${S}/chevron-16.svg`} alt="" className="h-[16px] w-[16px] rotate-90" />
          <p className="flex-1 text-[12px] leading-[16px] text-[#1b1d1c]">Channels</p>
        </div>
        {CHANNEL_ROWS.map((row) => (
          <FilterRowLine key={row.label} row={row} />
        ))}
      </div>
      <div className="flex flex-col gap-[2px] px-[12px] pt-[12px]">
        {CHAT_FILTER_ROWS.map((row) => (
          <FilterRowLine key={row.label} row={row} />
        ))}
      </div>
      <div className="flex h-[28px] items-center gap-[4px] px-[12px] py-[6px]">
        <img src={`${S}/chevron-more.svg`} alt="" className="h-[16px] w-[16px]" />
        <p className="text-[12px] leading-[16px] text-[#505451]">More</p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- chat list --- */

function ShellChatList() {
  return (
    <div className="absolute left-[259px] top-[44px] h-[1036px] w-[351px] overflow-hidden border-r border-[#e7e9e8] bg-white">
      <div className="flex items-center justify-between px-[12px] py-[6px]">
        <div className="flex items-start gap-[8px]">
          <img src={`${S}/panel.svg`} alt="" className="h-[20px] w-[20px]" />
          <div className="flex flex-col items-start justify-center">
            <div className="flex items-center gap-[2px]">
              <p className="text-[14px] font-medium leading-[20px] text-[#353735]">All Chats</p>
              <img src={`${S}/chevron-filled-down.svg`} alt="" className="h-[16px] w-[16px]" />
            </div>
            <div className="flex items-center gap-[4px]">
              <p className="text-[10px] leading-[12px] text-[#505451]">322 Chats</p>
              <span className="h-[4px] w-[4px] rounded-full bg-[#505451]" />
              <p className="text-[10px] font-bold leading-[12px] text-[#505451]">23 Unread</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-[8px]">
          <img src={`${S}/search.svg`} alt="" className="h-[24px] w-[24px]" />
          <span className="flex items-center rounded-[12px] bg-[#23a455] p-[4px]">
            <img src={`${S}/plus.svg`} alt="" className="h-[12px] w-[12px]" />
          </span>
        </div>
      </div>
      <div className="flex h-[36px] items-center gap-[4px] px-[12px] py-[4px]">
        <span className="rounded-full border border-[#848a86] px-[6px] py-[2px] text-[12px] font-medium leading-[16px] text-[#505451]">All</span>
        <span className="rounded-full bg-[#23a455] px-[6px] py-[2px] text-[12px] font-medium leading-[16px] text-white">Open</span>
        <span className="rounded-full border border-[#848a86] px-[6px] py-[2px] text-[12px] font-medium leading-[16px] text-[#505451]">Unread</span>
        <span className="rounded-full border border-[#848a86] px-[6px] py-[2px] text-[12px] font-medium leading-[16px] text-[#505451]">Pending</span>
      </div>
      <NewChatRows top={88} width={351} />
    </div>
  );
}

/* -------------------------------------------------------------- shell --- */

/** The finished ship — every plank native, the hull re-columned. */
export function NewShell() {
  return (
    <div
      className="relative h-[1080px] w-[1920px] overflow-hidden bg-[#f6f7f6] text-left"
      style={{ fontFamily: "var(--font-ti-inter), sans-serif" }}
    >
      <ShellGlobalHeader />
      <ShellLeftRail />
      <ShellFilterNav />
      <ShellChatList />
      <div className="absolute left-[610px] top-[44px] h-[1036px] w-[915px]">
        <NewChatHeader width={915} />
        <NewConversation width={915} />
        <NewComposer width={915} />
      </div>
      <div className="absolute left-[1525px] top-[44px] h-[1036px] w-[383px]">
        <NewContactPanel width={383} />
      </div>
    </div>
  );
}
