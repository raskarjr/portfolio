"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useTheme } from "next-themes";
import { WeatherDevTool } from "./weather-dev-tool";

/** Weather is one axis — a toy the visitor plays with, clear by
    default. Night/day is the theme axis, set by the visitor's clock. */
export type WeatherState = "clear" | "rain" | "wind" | "storm" | "snow";

type WeatherContextValue = {
  /** The sky currently showing. */
  state: WeatherState;
  night: boolean;
  /** Visitor/dev override; "auto" means the default clear sky. */
  override: WeatherState | "auto";
  setOverride: (value: WeatherState | "auto") => void;
};

const WeatherContext = createContext<WeatherContextValue>({
  state: "clear",
  night: false,
  override: "auto",
  setOverride: () => {},
});

/** Marks a dark theme we applied for night, so day can undo it. */
const WEATHER_THEME_FLAG = "theme-set-by-weather";

export function useWeather() {
  return useContext(WeatherContext);
}

const STATES: WeatherState[] = ["clear", "rain", "wind", "storm", "snow"];

/** Night by the visitor's own clock — no location involved. */
const NIGHT_FROM = 19;
const NIGHT_UNTIL = 6;

/**
 * The sky starts clear; visitors change it themselves (the tagline
 * link, ?weather=rain, or the dev tool). Night comes from the
 * visitor's clock and switches the theme to dark — but only if they've
 * never chosen a theme; an explicit preference always wins.
 */
export function WeatherProvider({ children }: { children: ReactNode }) {
  const [night, setNight] = useState(false);
  const [resolved, setResolved] = useState(false);
  const [override, setOverride] = useState<WeatherState | "auto">("auto");
  const { setTheme } = useTheme();

  const activeState = override === "auto" ? "clear" : override;

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("weather");
    if (forced && STATES.includes(forced as WeatherState)) {
      setOverride(forced as WeatherState);
    }

    const hour = new Date().getHours();
    setNight(hour >= NIGHT_FROM || hour < NIGHT_UNTIL);
    setResolved(true);
  }, []);

  // Tag the document so CSS can retune ink contrast per sky
  // (storm darkens the day backdrop, snow washes it out)
  useEffect(() => {
    document.documentElement.dataset.weather = activeState;
  }, [activeState]);

  // Night follows the visitor's clock, never the weather override
  useEffect(() => {
    if (!resolved) return;
    const stored = localStorage.getItem("theme");
    if (night) {
      if (!stored || stored === "system") {
        setTheme("dark");
        localStorage.setItem(WEATHER_THEME_FLAG, "1");
      }
    } else if (localStorage.getItem(WEATHER_THEME_FLAG)) {
      // Sun's back up — release the night theme we set on a past visit
      localStorage.removeItem(WEATHER_THEME_FLAG);
      setTheme("system");
    }
  }, [resolved, night, setTheme]);

  return (
    <WeatherContext.Provider
      value={{ state: activeState, night, override, setOverride }}
    >
      {children}
      {process.env.NODE_ENV === "development" && <WeatherDevTool />}
    </WeatherContext.Provider>
  );
}
