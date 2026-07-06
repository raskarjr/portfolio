"use client";

import { useState } from "react";
import { useWeather, type WeatherState } from "./weather-provider";

const OPTIONS: Array<WeatherState | "auto"> = [
  "auto",
  "clear",
  "rain",
  "wind",
  "night",
  "storm",
];

/**
 * Dev-only weather switcher. Rendered exclusively in development builds
 * (see WeatherProvider) — never ships to production.
 */
export function WeatherDevTool() {
  const { override, setOverride } = useWeather();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[200] flex flex-col items-end gap-2 font-mono text-[11px] uppercase tracking-wider">
      {open && (
        <div className="flex flex-col gap-1 rounded-xl border border-line bg-surface/90 p-1.5 shadow-lg backdrop-blur">
          {OPTIONS.map((option) => (
            <button
              key={option}
              onClick={() => setOverride(option)}
              className={`rounded-lg px-3 py-1.5 text-left transition-colors ${
                override === option
                  ? "bg-accent text-white"
                  : "text-muted hover:bg-line/50 hover:text-foreground"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle weather dev tool"
        className="rounded-full border border-line bg-surface/90 px-3 py-1.5 text-muted shadow-lg backdrop-blur transition-colors hover:text-foreground"
      >
        wx{override !== "auto" ? ` · ${override}` : ""}
      </button>
    </div>
  );
}
