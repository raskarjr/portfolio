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

/** Weather is one axis; night/day is the theme axis, handled
    separately. "storm" is just-for-fun — pickable, never forecast. */
export type WeatherState = "clear" | "rain" | "wind" | "storm" | "snow";

type Weather = { state: WeatherState; night: boolean; city: string | null };

type WeatherContextValue = {
  /** The sky currently showing (override wins over forecast). */
  state: WeatherState;
  /** The visitor's real forecast, regardless of override. */
  forecast: WeatherState;
  night: boolean;
  city: string | null;
  /** Visitor/dev override; "auto" follows the real forecast. */
  override: WeatherState | "auto";
  setOverride: (value: WeatherState | "auto") => void;
};

const WeatherContext = createContext<WeatherContextValue>({
  state: "clear",
  forecast: "clear",
  night: false,
  city: null,
  override: "auto",
  setOverride: () => {},
});

/** Marks a dark theme we applied for night, so day can undo it. */
const WEATHER_THEME_FLAG = "theme-set-by-weather";

export function useWeather() {
  return useContext(WeatherContext);
}

const STATES: WeatherState[] = ["clear", "rain", "wind", "storm", "snow"];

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
    night: false,
    city: null,
  });
  const [resolved, setResolved] = useState(false);
  const [override, setOverride] = useState<WeatherState | "auto">("auto");
  const { setTheme } = useTheme();

  const activeState = override === "auto" ? weather.state : override;

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("weather");
    if (forced && STATES.includes(forced as WeatherState)) {
      setOverride(forced as WeatherState);
    }

    let cancelled = false;
    fetch("/api/weather", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && STATES.includes(data?.state)) {
          setWeather({
            state: data.state,
            night: data.night === true,
            city: data.city ?? null,
          });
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

  // Tag the document so CSS can retune ink contrast per sky
  // (storm darkens the day backdrop, snow washes it out)
  useEffect(() => {
    document.documentElement.dataset.weather = activeState;
  }, [activeState]);

  // Night follows the visitor's real sun, never the weather override
  useEffect(() => {
    if (!resolved) return;
    const stored = localStorage.getItem("theme");
    if (weather.night) {
      if (!stored || stored === "system") {
        setTheme("dark");
        localStorage.setItem(WEATHER_THEME_FLAG, "1");
      }
    } else if (localStorage.getItem(WEATHER_THEME_FLAG)) {
      // Sun's back up — release the night theme we set on a past visit
      localStorage.removeItem(WEATHER_THEME_FLAG);
      setTheme("system");
    }
  }, [resolved, weather.night, setTheme]);

  return (
    <WeatherContext.Provider
      value={{
        state: activeState,
        forecast: weather.state,
        night: weather.night,
        city: weather.city,
        override,
        setOverride,
      }}
    >
      {children}
      {process.env.NODE_ENV === "development" && <WeatherDevTool />}
    </WeatherContext.Provider>
  );
}
