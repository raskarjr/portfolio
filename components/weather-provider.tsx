"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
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

export function useWeather() {
  return useContext(WeatherContext);
}

const STATES: WeatherState[] = ["clear", "rain", "wind", "storm", "snow"];

/** Night by the visitor's own clock — no location involved. */
const NIGHT_FROM = 19;
const NIGHT_UNTIL = 6;

/**
 * The sky starts clear; visitors change it themselves (the tagline
 * link, ?weather=rain, or the dev tool). Every visit opens with the
 * theme the visitor's clock calls for — day or night — regardless of
 * what any previous visit stored. The toggle still works, but only
 * for the current session.
 */
export function WeatherProvider({ children }: { children: ReactNode }) {
  const [night, setNight] = useState(false);
  const [override, setOverride] = useState<WeatherState | "auto">("auto");
  const { setTheme } = useTheme();

  const activeState = override === "auto" ? "clear" : override;

  // Once per page load — setTheme's identity changes on toggle, and
  // re-running this would snap the visitor's in-session choice back
  const initialised = useRef(false);
  useEffect(() => {
    if (initialised.current) return;
    initialised.current = true;

    const forced = new URLSearchParams(window.location.search).get("weather");
    if (forced && STATES.includes(forced as WeatherState)) {
      setOverride(forced as WeatherState);
    }

    const hour = new Date().getHours();
    const isNight = hour >= NIGHT_FROM || hour < NIGHT_UNTIL;
    setNight(isNight);
    setTheme(isNight ? "dark" : "light");
  }, [setTheme]);

  // Tag the document so CSS can retune ink contrast per sky
  // (storm darkens the day backdrop, snow washes it out)
  useEffect(() => {
    document.documentElement.dataset.weather = activeState;
  }, [activeState]);

  return (
    <WeatherContext.Provider
      value={{ state: activeState, night, override, setOverride }}
    >
      {children}
      {process.env.NODE_ENV === "development" && <WeatherDevTool />}
    </WeatherContext.Provider>
  );
}
