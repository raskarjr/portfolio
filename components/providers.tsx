"use client";

import { useEffect, useState } from "react";
import { ThemeProvider } from "next-themes";
import { ReactLenis } from "lenis/react";
import { WeatherProvider } from "./weather-provider";

function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.12, wheelMultiplier: 1 }}>
      {children}
    </ReactLenis>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <WeatherProvider>
        <SmoothScroll>{children}</SmoothScroll>
      </WeatherProvider>
    </ThemeProvider>
  );
}
