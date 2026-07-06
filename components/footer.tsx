"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { navLinks, site } from "@/lib/site";
import { LocalTime } from "./local-time";
import { Magnetic } from "./magnetic";
import { CloudShape } from "./home/sky";
import { useWeather, type WeatherState } from "./weather-provider";

const WEATHER_LABELS: Record<WeatherState, string> = {
  clear: "Clear skies",
  rain: "Raining",
  wind: "Windy",
  night: "Nightfall",
  storm: "Hurricane",
};

type Tree = { left: number; bottom: number; height: number; type: "pine" | "round" };

/** Lattice cell towers standing over the treeline. */
const TOWERS = [
  { left: 30, bottom: 25, height: 68 },
  { left: 66.5, bottom: 26, height: 54 },
];

/** Silhouettes scattered along the near-hill crest, denser at the flanks. */
const TREES: Tree[] = [
  { left: 2.5, bottom: 22, height: 30, type: "pine" },
  { left: 5.5, bottom: 20, height: 18, type: "round" },
  { left: 9, bottom: 24, height: 25, type: "pine" },
  { left: 15, bottom: 22, height: 14, type: "round" },
  { left: 21, bottom: 26, height: 20, type: "pine" },
  { left: 37, bottom: 26, height: 13, type: "round" },
  { left: 46, bottom: 28, height: 21, type: "pine" },
  { left: 59, bottom: 26, height: 14, type: "round" },
  { left: 70, bottom: 24, height: 26, type: "pine" },
  { left: 77, bottom: 22, height: 16, type: "round" },
  { left: 83.5, bottom: 22, height: 22, type: "pine" },
  { left: 92.5, bottom: 20, height: 29, type: "pine" },
  { left: 96, bottom: 19, height: 16, type: "round" },
];

export function Footer() {
  const reduced = useReducedMotion();
  const weather = useWeather();
  const storm = weather.state === "storm" && !reduced;
  const windy = (weather.state === "wind" && !reduced) || storm;

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        {/* CTA */}
        <div className="flex flex-col items-start gap-8 pb-20 md:flex-row md:items-end md:justify-between md:pb-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Next role, big problem, or just hello
            </p>
            <h2 className="mt-4 max-w-xl text-4xl font-medium tracking-tight md:text-6xl">
              Let&rsquo;s build something{" "}
              <em className="font-serif italic text-accent">useful.</em>
            </h2>
          </div>
          <Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 text-background transition-colors hover:bg-accent hover:text-white"
            >
              <span className="text-sm font-medium">{site.email}</span>
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          </Magnetic>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 border-t border-line py-12 md:grid-cols-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Navigate
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Connect
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-accent"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm transition-colors hover:text-accent"
                >
                  Email ↗
                </a>
              </li>
              <li>
                <a
                  href={site.resumePath}
                  download
                  className="text-sm transition-colors hover:text-accent"
                >
                  Download resume ↓
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-2 flex flex-col justify-between gap-6 md:items-end">
            <p className="font-mono text-xs text-muted">
              <LocalTime /> · {WEATHER_LABELS[weather.state]}
              {weather.city ? ` over ${weather.city}` : ""}
            </p>
            <p className="max-w-xs text-sm text-muted md:text-right">
              Designing B2B SaaS that treats business goals as design
              constraints.
            </p>
          </div>
        </div>
      </div>

      {/* Giant wordmark — a monument on the horizon, made of sky.
          Day: sunlit haze. Night: translucent, stars shine through. */}
      <div className="relative select-none px-2" aria-hidden>
        {/* Wordmark: the nav logo at monument scale, standing behind the treeline */}
        <div className="flex justify-center overflow-hidden px-2 pt-4">
          {"Raskar".split("").map((letter, i) => (
            <motion.span
              key={i}
              initial={reduced ? false : { y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-gradient-to-b from-[#c7dcf3] via-[#9fc1e8] to-[#6da1d9] bg-clip-text text-[20vw] font-bold leading-[0.95] tracking-[-0.04em] text-transparent dark:from-[#e8eefb]/90 dark:via-[#93a9d4]/55 dark:to-[#33436a]/35"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* The land: layered hills and trees closing the page */}
        <div className="absolute inset-x-0 bottom-0 z-10 h-[clamp(4.5rem,11vw,11rem)]">
          {/* Treeline fog */}
          <div
            className="absolute -top-1/2 left-0 w-[60vw] opacity-70 dark:opacity-15"
            style={{ animation: "cloud-drift 140s linear -50s infinite" }}
          >
            <CloudShape variant="stratus" className="w-full text-white blur-2xl" />
          </div>

          {/* Far hill */}
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full text-[#b7cbe2] transition-colors duration-1000 dark:text-[#0e1a36]"
          >
            <path
              fill="currentColor"
              d="M0,70 C240,50 480,66 720,55 C960,44 1200,62 1440,48 L1440,120 L0,120 Z"
            />
          </svg>

          {/* Near hill */}
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full text-[#8ea9c6] transition-colors duration-1000 dark:text-[#081126]"
          >
            <path
              fill="currentColor"
              d="M0,94 C260,80 520,92 760,84 C1000,76 1240,90 1440,82 L1440,120 L0,120 Z"
            />
          </svg>

          {/* Trees along the crest — same ink as the near hill so they merge */}
          {TREES.map((tree, i) => (
            <svg
              key={i}
              viewBox={tree.type === "pine" ? "0 0 20 34" : "0 0 20 30"}
              className="absolute text-[#8ea9c6] transition-colors duration-1000 dark:text-[#081126]"
              style={{
                left: `${tree.left}%`,
                bottom: `${tree.bottom}%`,
                height: tree.height * 1.35,
                width: tree.height * 1.35 * 0.62,
                transformOrigin: "50% 100%",
                animation: storm
                  ? `tree-sway-hard ${0.5 + (i % 4) * 0.12}s ease-in-out ${
                      i * 0.07
                    }s infinite alternate`
                  : windy
                    ? `tree-sway ${1.6 + (i % 4) * 0.35}s ease-in-out ${
                        i * 0.22
                      }s infinite alternate`
                    : undefined,
              }}
            >
              {tree.type === "pine" ? (
                <path
                  fill="currentColor"
                  d="M10 1 L15 11 L5 11 Z M10 7 L16.5 19 L3.5 19 Z M10 14 L18 27 L2 27 Z M8.6 27 h2.8 v7 h-2.8 Z"
                />
              ) : (
                <path
                  fill="currentColor"
                  d="M10 2 a8.2 8.2 0 1 1 -0.01 0 Z M8.7 16 h2.6 v14 h-2.6 Z"
                />
              )}
            </svg>
          ))}

          {/* Cell towers — rigid lattice masts among the swaying trees */}
          {TOWERS.map((tower, i) => (
            <svg
              key={i}
              viewBox="0 0 24 64"
              fill="none"
              className="absolute text-[#8ea9c6] transition-colors duration-1000 dark:text-[#081126]"
              style={{
                left: `${tower.left}%`,
                bottom: `${tower.bottom}%`,
                height: tower.height,
                width: tower.height * (24 / 64),
              }}
            >
              <g stroke="currentColor">
                {/* Legs converging toward the top */}
                <path d="M7 64 L11.4 6 M17 64 L12.6 6" strokeWidth="1.6" />
                {/* Cross braces */}
                <path
                  d="M8 56 L16 48 M8 48 L16 56 M8.7 42 L15.3 35 M8.7 35 L15.3 42 M9.4 28 L14.6 22 M9.4 22 L14.6 28 M10 15 L14 11 M10 11 L14 15"
                  strokeWidth="0.9"
                />
                {/* Mast and antenna arm */}
                <path d="M12 6 L12 1 M9.5 9.5 L14.5 9.5" strokeWidth="1.3" />
              </g>
              {/* Beacon — slow blink, dim enough to sit in the scene */}
              <circle
                cx="12"
                cy="1.5"
                r="1.4"
                fill="var(--accent)"
                opacity="0.7"
                style={{ animation: "twinkle 3.2s ease-in-out infinite" }}
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 font-mono text-[11px] uppercase tracking-wider text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <span>© 2026 {site.name}</span>
          <span>Designed & built with intent</span>
          <span>→ {site.version}</span>
        </div>
      </div>
    </footer>
  );
}
