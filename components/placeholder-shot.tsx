/**
 * Art-directed placeholder visuals for case studies until real product
 * screenshots are cleared for publishing.
 */
export function PlaceholderShot({ variant }: { variant: "inbox" | "agents" }) {
  return (
    <div className="relative h-full w-full p-6 md:p-12">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-background/80 shadow-sm">
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-foreground/15" />
          <span className="h-2 w-2 rounded-full bg-foreground/15" />
          <span className="h-2 w-2 rounded-full bg-foreground/15" />
          <span className="mx-auto h-4 w-1/3 rounded-full bg-foreground/[0.06]" />
        </div>

        {variant === "inbox" ? (
          <div className="flex flex-1 overflow-hidden">
            {/* Sidebar */}
            <div className="hidden w-[18%] flex-col gap-2 border-r border-line p-3 sm:flex">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`h-2.5 rounded-full ${i === 0 ? "bg-accent/50" : "bg-foreground/[0.08]"}`}
                  style={{ width: `${85 - i * 8}%` }}
                />
              ))}
            </div>
            {/* Conversation list */}
            <div className="flex w-[38%] flex-col gap-2 border-r border-line p-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`flex flex-col gap-1.5 rounded-lg p-2.5 ${i === 1 ? "bg-accent/10" : "bg-foreground/[0.04]"}`}
                >
                  <div className="h-2 w-3/5 rounded-full bg-foreground/15" />
                  <div className="h-2 w-4/5 rounded-full bg-foreground/[0.07]" />
                </div>
              ))}
            </div>
            {/* Chat pane */}
            <div className="flex flex-1 flex-col justify-end gap-2 p-3">
              <div className="h-8 w-3/5 self-start rounded-xl rounded-bl-sm bg-foreground/[0.07]" />
              <div className="h-11 w-2/3 self-end rounded-xl rounded-br-sm bg-accent/25" />
              <div className="h-8 w-1/2 self-start rounded-xl rounded-bl-sm bg-foreground/[0.07]" />
              <div className="mt-2 h-9 rounded-lg border border-line" />
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
            {/* Natural-language prompt bar */}
            <div className="flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/5 px-4 py-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              <div className="h-2.5 w-2/3 rounded-full bg-foreground/15" />
            </div>
            {/* Agent cards */}
            <div className="grid flex-1 grid-cols-3 gap-3">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-2 rounded-xl border border-line bg-foreground/[0.03] p-3"
                >
                  <div className="h-6 w-6 rounded-lg bg-accent/25" />
                  <div className="h-2 w-4/5 rounded-full bg-foreground/15" />
                  <div className="h-2 w-3/5 rounded-full bg-foreground/[0.07]" />
                  <div className="mt-auto h-4 w-1/2 rounded-full bg-foreground/[0.06]" />
                </div>
              ))}
            </div>
            {/* Schedule row */}
            <div className="flex items-center justify-between rounded-xl border border-line px-4 py-2.5">
              <div className="h-2 w-1/4 rounded-full bg-foreground/15" />
              <div className="h-4 w-9 rounded-full bg-accent/40" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
