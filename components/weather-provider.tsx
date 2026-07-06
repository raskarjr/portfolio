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

/** "storm" is a just-for-fun state — only reachable via the dev tool
    or ?weather=storm, never returned by the forecast API. */
export type WeatherState = "clear" | "rain" | "wind" | "night" | "storm";

type Weather = { state: WeatherState; city: string | null };

type WeatherContextValue = Weather & {
  /** Dev-tool override; "auto" follows the real forecast. */
  override: WeatherState | "auto";
  setOverride: (value: WeatherState | "auto") => void;
};

const WeatherContext = createContext<WeatherContextValue>({
  state: "clear",
  city: null,
  override: "auto",
  setOverride: () => {},
});

/** Marks a dark theme we applied for night, so day can undo it. */
const WEATHER_THEME_FLAG = "theme-set-by-weather";

export function useWeather() {
  return useContext(WeatherContext);
}

const STATES: WeatherState[] = ["clear", "rain", "wind", "night", "storm"];

/**
 * Resolves the visitor's weather once per load: geo comes from Vercel's
 * IP headers server-side, conditions from Open-Meteo. `?weather=rain`
 * (or clear/wind/night) forces a state for previewing.
 *
 * Night mirrors the visitor's actual sky by switching the theme to dark —
 * but only if they've never chosen a theme themselves; an explicit
 * preference always wins.
 */
export function WeatherProvider({ children }: { children: ReactNode }) {
  const [weather, setWeather] = useState<Weather>({
    state: "clear",
    city: null,
  });
  const [resolved, setResolved] = useState(false);
  const [override, setOverride] = useState<WeatherState | "auto">("auto");
  const { setTheme } = useTheme();

  const active: Weather =
    override === "auto" ? weather : { state: override, city: null };
  const activeResolved = resolved || override !== "auto";

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("weather");
    if (forced && STATES.includes(forced as WeatherState)) {
      setWeather({ state: forced as WeatherState, city: null });
      setResolved(true);
      return;
    }

    let cancelled = false;
    fetch("/api/weather")
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && STATES.includes(data?.state)) {
          setWeather({ state: data.state, city: data.city ?? null });
        }
      })
      .catch(() => {
        // Decoration only — stay on clear skies
      })
      .finally(() => {
        if (!cancelled) setResolved(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!activeResolved) return;
    const stored = localStorage.getItem("theme");
    if (active.state === "night") {
      if (!stored || stored === "system") {
        setTheme("dark");
        localStorage.setItem(WEATHER_THEME_FLAG, "1");
      }
    } else if (localStorage.getItem(WEATHER_THEME_FLAG)) {
      // Sun's back up — release the night theme we set on a past visit
      localStorage.removeItem(WEATHER_THEME_FLAG);
      setTheme("system");
    }
  }, [activeResolved, active.state, setTheme]);

  return (
    <WeatherContext.Provider value={{ ...active, override, setOverride }}>
      {children}
      {process.env.NODE_ENV === "development" && <WeatherDevTool />}
    </WeatherContext.Provider>
  );
}
