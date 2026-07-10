/* The old Wati Team Inbox, rebuilt pixel-for-pixel from the original Figma
 * (frame 3023:1386 "Detailed View", 1920×1080). Every block the case study
 * swaps is its own component so a step can replace one plank at a time.
 * Coordinates are absolute on purpose — this is a diorama, not a layout. */

import { NewChatHeader, NewChatRows, NewComposer, NewContactPanel, NewConversation } from "./new-ui";

const A = "/work/team-inbox/old";

/* ---------------------------------------------------------------- nav --- */

const NAV_ITEMS = [
  { icon: "icon-contacts", label: "Contacts", ix: 384, tx: 416 },
  { icon: "icon-broadcast", label: "Broadcast", ix: 518, tx: 550, iy: 34 },
  { icon: "icon-automation", label: "Automation", ix: 661, tx: 693, iy: 34 },
  { icon: "coco-menu-22", label: "Dashboard", ix: 816, tx: 847, size: 22 },
  { icon: "coco-note", label: "API Docs", ix: 964, tx: 996 },
];

export function OldNav() {
  return (
    <div className="absolute left-0 top-0 h-[90px] w-[1920px] border-b border-[#e8eaf2] bg-white">
      {/* Wati logo */}
      <div className="absolute left-[27px] top-[24px] h-[38px] w-[93px]">
        <img src={`${A}/wati-logomark.svg`} alt="" className="absolute left-0 top-0 h-[37px] w-[37px]" />
        <img src={`${A}/wati-logotype.svg`} alt="" className="absolute left-[42px] top-[6px] h-[19px] w-[51px]" />
      </div>

      {/* Active item */}
      <img src={`${A}/icon-inbox.svg`} alt="" className="absolute left-[229px] top-[33px] h-[24px] w-[24px]" />
      <p className="absolute left-[261px] top-[33px] text-[15px] font-semibold text-[#23a455]">Team Inbox</p>

      {NAV_ITEMS.map((item) => (
        <span key={item.label}>
          <img
            src={`${A}/${item.icon}.svg`}
            alt=""
            className="absolute"
            style={{ left: item.ix, top: item.iy ?? 33, width: item.size ?? 24, height: item.size ?? 24 }}
          />
          <p className="absolute top-[33px] text-[15px] text-[#666]" style={{ left: item.tx }}>
            {item.label}
          </p>
        </span>
      ))}

      {/* Settings — two-part icon */}
      <span className="absolute left-[1093px] top-[33px] block h-[24px] w-[24px]">
        <img src={`${A}/icon-settings-a.svg`} alt="" className="absolute left-[3px] top-[3px] h-[18px] w-[18px]" />
        <img src={`${A}/icon-settings-b.svg`} alt="" className="absolute left-[9.5px] top-[9.5px] h-[5px] w-[5px]" />
      </span>
      <p className="absolute left-[1125px] top-[33px] text-[15px] text-[#666]">Settings</p>

      {/* Right cluster */}
      <img src={`${A}/icon-menu-24.svg`} alt="" className="absolute left-[1308px] top-[33px] h-[24px] w-[24px]" />
      <span className="absolute left-[1347px] top-[35px] h-[21px] w-px bg-[#90a1bd]/40" />
      <span className="absolute left-[1362px] top-[33px] block h-[24px] w-[24px]">
        <img src={`${A}/icon-notification.svg`} alt="" className="absolute h-[124%] w-[105%]" style={{ left: "-1%", top: 0 }} />
      </span>
      <span className="absolute left-[1401px] top-[35px] h-[21px] w-px bg-[#90a1bd]/40" />
      <img src={`${A}/icon-question.svg`} alt="" className="absolute left-[1416px] top-[33px] h-[24px] w-[24px]" />

      <p className="absolute left-[1480px] top-[23px] text-[12px] text-[#333]">Connected</p>
      <p className="absolute left-[1480px] top-[41px] text-[15px] font-medium text-[#14a34d]">+91 9876543210</p>

      <img src={`${A}/profile-photo.png`} alt="" className="absolute left-[1629px] top-[18px] h-[55px] w-[55px] rounded-full object-cover" />
      <span className="absolute left-[1669px] top-[58px] h-[15px] w-[15px] rounded-full border-2 border-white bg-[#14a34d]" />
      <p className="absolute left-[1704px] top-[23px] text-[15px] font-semibold text-[#333]">John Mevis</p>
      <p className="absolute left-[1705px] top-[48px] text-[14px] text-[#666]/80">john.mevis@gmail.com</p>
      <img src={`${A}/arrow-bottom.svg`} alt="" className="absolute left-[1856px] top-[22px] h-[24px] w-[24px]" />
    </div>
  );
}

/* ---------------------------------------------------------- chat list --- */

type Pill = { label: string; fg: string; bg: string };

const PILLS: Record<string, Pill> = {
  open: { label: "Open", fg: "#0e71c3", bg: "rgba(14,113,195,0.11)" },
  solved: { label: "Solved", fg: "#14a34d", bg: "rgba(20,163,77,0.11)" },
  pending: { label: "Pending", fg: "#ffb906", bg: "rgba(255,185,6,0.11)" },
  expired: { label: "Expired", fg: "#ff0e0e", bg: "rgba(255,14,14,0.10)" },
  blocked: { label: "Blocked", fg: "#222", bg: "rgba(34,34,34,0.11)" },
};

const CHAT_ROWS = [
  { initials: "JM", name: "Johnny Martinez", msg: "I am connectiong you because of the...", operator: "Marc Merle", starred: true },
  { initials: "KD", name: "Kevin Dukkon", msg: "Would you take a look at files?", operator: "Brad Hansen", pill: PILLS.solved },
  { initials: "AR", name: "Albina Ranniaia", msg: "Good afternoon.", operator: "Abinash Mohanty", pill: PILLS.pending },
  { initials: "GS", name: "George Samuel", msg: "It’s rare to find a customer", operator: "Shannon Malloy", pill: PILLS.expired },
  { initials: "LM", name: "Lethicia Matos", msg: "Copy the text below to attributes", operator: "Rimon Hasan", pill: PILLS.blocked },
  { initials: "GS", name: "George Samuel", msg: "It’s rare to find a customer", operator: "Riski Ardiansyah", pill: PILLS.blocked },
  { initials: "LM", name: "Lethicia Matos", msg: "Copy the text below to attributes", operator: "Gareth Johnson", pill: PILLS.blocked },
];

function StatusPill({ pill }: { pill: Pill }) {
  return (
    <span
      className="absolute left-[346px] top-[50px] flex h-[30px] w-[84px] items-center justify-center rounded-full text-[12px] font-semibold"
      style={{ backgroundColor: pill.bg, color: pill.fg }}
    >
      {pill.label}
    </span>
  );
}

/** Block 1 — the chat list item (selected row is the swap target). */
export function OldChatListItem() {
  return (
    <div className="absolute left-0 top-0 h-[100px] w-[450px]">
      <div className="absolute inset-0 bg-[#23a455] opacity-10" />
      <div className="absolute left-[447px] top-0 h-[100px] w-[3px] bg-[#23a455]" />
      <span className="absolute left-[20px] top-[25px] flex h-[50px] w-[50px] items-center justify-center rounded-full bg-white">
        <span className="text-[20px] font-medium text-[#23a455]">AP</span>
      </span>
      <p className="absolute left-[85px] top-[16px] text-[15px] font-semibold text-[#333]">Alison Parker</p>
      <p className="absolute left-[85px] top-[41px] w-[170px] text-[13px] leading-[20px] text-[#666]">We almost done with brief</p>
      <p className="absolute left-[85px] top-[65px] text-[12px] italic text-[#f93]">John Doe</p>
      <p className="absolute left-[401px] top-[20px] text-[12px] text-[#666]">12:00</p>
      <StatusPill pill={PILLS.open} />
    </div>
  );
}

export function OldChatList({ newItems = false }: { newItems?: boolean }) {
  return (
    <div className="absolute left-0 top-0 h-[990px] w-[450px] overflow-hidden bg-white">
      {/* Search bar */}
      <div className="absolute left-[12px] top-[12px] h-[41px] w-[426px] rounded-[10px] bg-[#f9f9f9]">
        <img src={`${A}/icon-search.svg`} alt="" className="absolute left-[14px] top-[12px] h-[16px] w-[16px]" />
        <p className="ti-inter absolute left-[40px] top-[11px] text-[14px] font-medium leading-[20px] text-[#888] opacity-50">Search</p>
        <span className="absolute left-[268px] top-[13px] h-[15px] w-px bg-[#e1e1e1]" />
        <p className="absolute left-[282px] top-[13px] text-[14px] font-semibold capitalize leading-[14px] text-[#666]">All</p>
        <img src={`${A}/chevron-13x7.svg`} alt="" className="absolute left-[399px] top-[19px] h-[7px] w-[13px]" />
      </div>

      {/* All Chats header */}
      <div className="absolute left-[12px] top-[78px] h-[35px] w-[426px]">
        <p className="ti-inter absolute left-0 top-px text-[18px] font-bold capitalize leading-[14px] text-[#666]">All Chats</p>
        <img src={`${A}/chevron-10x6.svg`} alt="" className="absolute left-[88px] top-[6px] h-[6.5px] w-[10.5px]" />
        <span className="ti-inter absolute left-0 top-[21px] flex items-center gap-[5px] leading-[14px]">
          <span className="text-[12px] font-semibold capitalize text-[#888]">1250 chats</span>
          <span className="h-[5px] w-[5px] rounded-full bg-[#888]" />
          <span className="text-[12px] font-semibold capitalize text-[#666] underline">15 Unread</span>
        </span>
        <img src={`${A}/btn-filter.svg`} alt="" className="absolute left-[348px] top-0 h-[35px] w-[35px]" />
        <img src={`${A}/btn-plus.svg`} alt="" className="absolute left-[391px] top-0 h-[35px] w-[35px]" />
      </div>

      {/* Today rule */}
      <div className="absolute left-[12px] top-[141px] flex w-[426px] items-center gap-[32px]">
        <p className="text-[12px] font-bold capitalize leading-[14px] text-[#888]">Today</p>
        <span className="h-px w-[288px] bg-[#f4f1ed]" />
      </div>

      {/* Rows — plank 02 swaps these for the new item component */}
      {newItems ? (
        <NewChatRows />
      ) : (
      <div className="absolute left-0 top-[169px] w-[450px]">
        <OldChatListItem />
        {CHAT_ROWS.map((row, i) => (
          <div key={i} className="absolute left-0 w-[450px]" style={{ top: 100 * (i + 1), height: 100 }}>
            <span className="absolute left-[85px] right-[20px] top-0 h-px bg-black/10" />
            <span className="absolute left-[20px] top-[25px] flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#ecf6ec]">
              <span className="text-[20px] font-medium text-[#23a455]">{row.initials}</span>
            </span>
            <p className="absolute left-[85px] top-[18px] text-[14px] font-semibold text-[#333]">{row.name}</p>
            {row.starred && <img src={`${A}/star.svg`} alt="" className="absolute left-[214px] top-[21px] h-[15px] w-[15px]" />}
            <p className="absolute left-[85px] top-[41px] text-[13px] text-[#666]">{row.msg}</p>
            <p className="absolute left-[85px] top-[65px] text-[12px] italic text-[#f93]">{row.operator}</p>
            <p className="absolute left-[401px] top-[20px] text-[12px] text-[#666]">12:00</p>
            {row.pill && <StatusPill pill={row.pill} />}
          </div>
        ))}
      </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------- chat header --- */

/** Block 2 — the chat area header. */
export function OldChatHeader() {
  return (
    <div className="absolute left-0 top-0 h-[80px] w-[1070px] bg-white">
      {/* SLA timer ring (single exported composite) */}
      <img src={`${A}/sla-ring.png`} alt="" className="absolute left-[32px] top-[8px] h-[64px] w-[64px]" />

      <span className="absolute left-[118px] top-[20px] flex h-[39px] w-[39px] items-center justify-center rounded-full bg-[#dcf7e7]">
        <span className="ti-inter text-[14px] font-bold text-[#23a455]">J</span>
      </span>
      <p className="ti-inter absolute left-[165px] top-[20px] text-[14px] font-bold leading-[17px] text-[#333]">John Mevis</p>
      <p className="ti-inter absolute left-[165px] top-[41px] text-[12px] font-medium leading-[15px] text-[#666]">Available</p>

      {/* Select Operator */}
      <div className="absolute left-[267px] top-[20px] h-[40px] w-[223px] rounded-[5px] bg-[#f8f9fe]">
        <p className="ti-inter absolute left-[16px] top-[12px] text-[12px] font-semibold text-[#666]">Select Operator</p>
        <img src={`${A}/arrow-bottom-1.svg`} alt="" className="absolute left-[191px] top-[8px] h-[24px] w-[24px]" />
      </div>

      {/* Right: quick actions + Submit As */}
      <div className="absolute left-[761px] top-[20px] flex h-[40px] items-center rounded-[5px] bg-[#f8f9fe] px-[10px]">
        <img src={`${A}/header-icons.svg`} alt="" className="h-[21px] w-[99px]" />
      </div>
      <div className="absolute left-[890px] top-[20px] h-[40px] w-[148px] rounded-[5px] bg-[#f8f9fe]">
        <p className="absolute left-[16px] top-[11px] text-[12px] font-semibold text-[#666]">Submit As</p>
        <img src={`${A}/arrow-bottom-2.svg`} alt="" className="absolute left-[116px] top-[8px] h-[24px] w-[25px]" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------- conversation --- */

function SysLine({ y, text, textX }: { y: number; text: string; textX: number }) {
  return (
    <>
      <span className="absolute h-px w-[270px] bg-[#90a1bd]/32" style={{ left: 68, top: y + 9 }} />
      <p className="absolute text-[12px] font-medium text-[#666]" style={{ left: textX, top: y }}>
        {text}
      </p>
      <span className="absolute h-px w-[270px] bg-[#90a1bd]/32" style={{ left: 740, top: y + 9 }} />
    </>
  );
}

function Timestamp({ x, y }: { x: number; y: number }) {
  return (
    <span className="absolute text-[12px] font-medium text-[#666]" style={{ left: x, top: y }}>
      18 Mar <span style={{ paddingLeft: 5 }}>7:05 PM</span>
    </span>
  );
}

/** Block 3 — the conversation area. */
export function OldConversation() {
  return (
    <div className="absolute left-0 top-[80px] h-[842px] w-[1070px]">
      <SysLine y={18} textX={367} text="The chat has been initialized by contact Johnny Martinez" />

      <Timestamp x={60} y={66} />
      <div className="absolute left-[60px] top-[89px] h-[56px] w-[376px] rounded-[15px] rounded-tl-none bg-white">
        <p className="absolute left-[20px] top-[18px] text-[14px] font-medium text-[#333]">Thanks for contacting CFI. We will respond soon</p>
      </div>

      <SysLine y={175} textX={389} text="The chat has been assigned to bot by John Mevis" />

      <Timestamp x={920} y={223} />
      <img src={`${A}/bot-icon.svg`} alt="" className="absolute left-[673px] top-[254px] h-[41px] w-[44px]" />
      <div className="absolute left-[737px] top-[246px] h-[56px] w-[273px] rounded-[15px] rounded-tr-none bg-[#dcf0e4]">
        <p className="absolute left-[20px] top-[18px] text-[14px] font-medium text-[#333]">How are you today? all good?</p>
      </div>
      <img src={`${A}/check-double.svg`} alt="" className="absolute left-[976px] top-[262px] h-[24px] w-[24px]" />

      <Timestamp x={60} y={312} />
      <div className="absolute left-[60px] top-[335px] h-[56px] w-[204px] rounded-r-[15px] bg-white">
        <p className="absolute left-[20px] top-[18px] text-[14px] font-medium text-[#333]">I’m good. Is this crysal?</p>
      </div>
      <div className="absolute left-[60px] top-[394px] h-[56px] w-[504px] rounded-[15px] rounded-tl-none bg-white">
        <p className="absolute left-[20px] top-[18px] text-[14px] font-medium text-[#333]">Do you want me to rather call you in the morning? Thanks Buds</p>
      </div>

      <Timestamp x={920} y={488} />
      <img src={`${A}/bot-icon.svg`} alt="" className="absolute left-[702px] top-[511px] h-[41px] w-[44px]" />
      <div className="absolute left-[766px] top-[511px] h-[160px] w-[244px] rounded-[15px] rounded-tr-none bg-[#dcf0e4]">
        <div className="absolute left-[20px] top-[20px] text-[14px] font-medium leading-normal text-[#333]">
          <p>What would you like to do?</p>
          <p>&#8203;</p>
          <ol className="list-decimal">
            <li className="ms-[21px]">Place on order</li>
            <li className="ms-[21px]">Track an existing order</li>
            <li className="ms-[21px]">Review our store</li>
          </ol>
        </div>
      </div>
      <img src={`${A}/check-double.svg`} alt="" className="absolute left-[976px] top-[637px] h-[24px] w-[24px]" />

      <Timestamp x={60} y={681} />
      <div className="absolute left-[60px] top-[704px] h-[56px] w-[212px] rounded-[15px] rounded-tl-none bg-white">
        <p className="absolute left-[20px] top-[18px] text-[14px] font-medium text-[#333]">I want to place an order</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ composer --- */

/** Block 4 — the message composer. */
export function OldComposer() {
  return (
    <div className="absolute left-0 top-[922px] h-[68px] w-[1070px]">
      <div className="absolute left-[48px] top-0 h-[68px] w-[946px] rounded-[5px] bg-white">
        <p className="absolute left-[30px] top-[25px] text-[13px] font-medium text-[#666]">Type your message...</p>
        {/* Sized wrapper on purpose: preflight's img{max-width:100%}
            collapses icons inside a zero-width absolute parent. */}
        <div className="absolute left-[602px] top-[15px] h-[40px] w-[325px]">
          <img src={`${A}/icon-attach.svg`} alt="" className="absolute left-0 top-[8px] h-[24px] w-[24px]" />
          <img src={`${A}/icon-smiley.svg`} alt="" className="absolute left-[44px] top-[8px] h-[24px] w-[24px]" />
          <img src={`${A}/icon-electricity.svg`} alt="" className="absolute left-[88px] top-[8px] h-[24px] w-[24px]" />
          <img src={`${A}/icon-sticker.svg`} alt="" className="absolute left-[132px] top-[8px] h-[24px] w-[24px]" />
          <img src={`${A}/icon-notes-send.svg`} alt="" className="absolute left-[176px] top-[9px] h-[22px] w-[24px]" />
          <div className="absolute left-[220px] top-0 h-[40px] w-[105px] rounded-[5px] bg-[#23a455]">
            <p className="absolute left-[20px] top-[10px] text-[13px] font-medium text-white">Send</p>
            <span className="absolute left-[73px] top-[9px] h-[23px] w-px bg-white/40" />
            <img src={`${A}/arrow-top-vector.svg`} alt="" className="absolute left-[86px] top-[15px] h-[10px] w-[8px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------ contact panel --- */

const PARAMS = [
  ["Name", "Jonny Evans"],
  ["Number of orders", "number_of orders"],
  ["Order date", "order_date"],
  ["Amount spent", "amount_spent"],
  ["Total spent", "total_spent"],
  ["Payment mode", "payment_mode"],
  ["Tracking URL", "tracking_url"],
  ["Abandoned cart date", "abandoned_date"],
];

/** Block 5 — the contact info panel. */
export function OldContactPanel() {
  return (
    <div className="absolute left-0 top-0 h-[990px] w-[400px] overflow-hidden bg-white">
      <span className="absolute left-[20px] top-[31px] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#ecf6ec]">
        <span className="text-[20px] font-medium text-[#23a455]">AP</span>
      </span>
      <span className="absolute left-[65px] top-[76px] h-[15px] w-[15px] rounded-full border-2 border-white bg-[#14a34d]" />
      <p className="absolute left-[95px] top-[38px] text-[16px] font-semibold text-[#333]">Alison Parker</p>
      <p className="absolute left-[95px] top-[64px] text-[14px] text-[#666]">Available</p>
      <span className="absolute left-[303px] top-[42px] h-[36px] w-[36px] rounded-[8px] border border-[#666] opacity-20" />
      <img src={`${A}/icon-whatsapp.svg`} alt="" className="absolute left-[313px] top-[52px] h-[16px] w-[16px]" />
      <span className="absolute left-[344px] top-[42px] h-[36px] w-[36px] rounded-[8px] border border-[#666] opacity-20" />
      <img src={`${A}/icon-comments.svg`} alt="" className="absolute left-[354px] top-[52px] h-[16px] w-[16px]" />

      <span className="absolute left-[20px] top-[121px] h-px w-[360px] bg-black/10" />
      <p className="absolute left-[20px] top-[151px] text-[16px] font-semibold text-[#333]">Basic Information</p>
      <p className="absolute left-[20px] top-[180px] whitespace-pre text-[14px] text-[#666]">{`Phone Number :  +91 98765 43210`}</p>
      <img src={`${A}/flag-india.svg`} alt="" className="absolute left-[260px] top-[180px] h-[18px] w-[18px]" />
      <span className="absolute left-[344px] top-[157px] h-[36px] w-[36px] rounded-[8px] border border-[#666]" />
      <img src={`${A}/icon-copy.svg`} alt="" className="absolute left-[353px] top-[166px] h-[18px] w-[18px]" />
      <span className="absolute left-[20px] top-[231px] h-px w-[360px] bg-black/10" />

      {/* Contact custom parameters */}
      <div className="absolute left-[16px] top-[245px] w-[365px]">
        <div className="flex h-[40px] items-center justify-between">
          <p className="ti-inter text-[16px] font-semibold text-[#333]">Contact Custom Parameters</p>
          <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[8px] bg-[#23a455]">
            <img src={`${A}/icon-edit.svg`} alt="" className="h-[20px] w-[20px]" />
          </span>
        </div>
        <div className="ti-inter mt-[16px] flex flex-col gap-[4px]">
          {PARAMS.map(([label, value]) => (
            <div key={label} className="flex h-[44px] w-full">
              <span className="flex h-full flex-1 items-center rounded-l-[5px] border border-[#f3f3f3] bg-white px-[12px] text-[13px] font-semibold text-[#666]">
                {label}
              </span>
              <span className="flex h-full flex-1 items-center rounded-r-[5px] border border-[#f3f3f3] bg-white px-[8px] text-[13px] font-bold text-[#333]">
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tags */}
      <p className="ti-inter absolute left-[13px] top-[695px] text-[16px] font-bold text-[#333]">Tags</p>
      <div className="absolute left-[13px] top-[734px] h-[46px] w-[360px] rounded-[8px] border border-black/10">
        <img src={`${A}/feather-tag.svg`} alt="" className="absolute left-[13px] top-[14px] h-[20px] w-[20px]" />
        <p className="ti-inter absolute left-[38px] top-[14px] text-[13px] font-semibold text-[#a8a8a8]">Add a tag...</p>
      </div>
      <div className="absolute left-[13px] top-[795px] h-[48px] w-[157px] rounded-full bg-[#f5f6fa]">
        <p className="ti-inter absolute left-[13px] top-[16px] text-[12px] font-bold text-[#666]">General Enquiry</p>
        <img src={`${A}/icon-cancel.svg`} alt="" className="absolute left-[125px] top-[14px] h-[20px] w-[20px]" />
      </div>
      <div className="absolute left-[175px] top-[795px] h-[48px] w-[167px] rounded-full bg-[#f5f6fa]">
        <p className="ti-inter absolute left-[13px] top-[16px] text-[12px] font-bold text-[#666]">Shipping Enquiry</p>
        <img src={`${A}/icon-cancel.svg`} alt="" className="absolute left-[135px] top-[14px] h-[20px] w-[20px]" />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- assembly --- */

export function OldInbox({
  newChatItem = false,
  newChatHeader = false,
  newConversation = false,
  newComposer = false,
  newContactPanel = false,
}: {
  newChatItem?: boolean;
  newChatHeader?: boolean;
  newConversation?: boolean;
  newComposer?: boolean;
  newContactPanel?: boolean;
}) {
  return (
    <div
      className="relative h-[1080px] w-[1920px] overflow-hidden bg-[#f5f6fa] text-left"
      // --stage-font lets the typography plank reletter the whole ship:
      // Poppins by default, Inter once plank 01 is swapped.
      style={{ fontFamily: "var(--stage-font, var(--font-ti-poppins)), sans-serif" }}
    >
      <OldNav />
      <div className="absolute left-0 top-[91px] h-[990px] w-[1920px]">
        <OldChatList newItems={newChatItem} />
        <div className="absolute left-[450px] top-0 h-[990px] w-[1070px]">
          {/* Plank 03 — the 56px header leaves 24px of hull above the
              conversation; the messages don't move. */}
          {newChatHeader ? <NewChatHeader /> : <OldChatHeader />}
          {newConversation ? <NewConversation /> : <OldConversation />}
          {newComposer ? <NewComposer /> : <OldComposer />}
        </div>
        <div className="absolute left-[1520px] top-0 h-[990px] w-[400px]">
          {newContactPanel ? <NewContactPanel /> : <OldContactPanel />}
        </div>
      </div>
    </div>
  );
}
