"use client";

import { motion, type MotionValue } from "motion/react";

/**
 * The sky: day (blue sky, drifting clouds, soft sun) and night
 * (starfield, crescent moon, moonlit clouds). Both scenes are always
 * rendered and crossfade on theme change, so toggling feels like dusk.
 *
 * `atmosphere` controls the presence of clouds + sun/moon (0..1) so the
 * sky can recede while reading without losing the gradient or stars.
 *
 * Star positions use a seeded PRNG so server and client render the
 * exact same field (no hydration mismatch).
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260705);

const STARS = Array.from({ length: 90 }, () => ({
  left: rand() * 100,
  top: rand() * 68,
  size: rand() < 0.12 ? 2.5 : rand() < 0.5 ? 2 : 1.5,
  duration: 2.2 + rand() * 4,
  delay: rand() * 6,
  opacity: 0.35 + rand() * 0.65,
}));

type CloudVariant = "cumulus" | "stratus" | "wisp";

type CloudSpec = {
  variant: CloudVariant;
  top: string;
  width: string;
  duration: number;
  delay: number;
  opacity: number;
  blur: string;
};

const CLOUDS: CloudSpec[] = [
  { variant: "cumulus", top: "5%", width: "36vw", duration: 95, delay: -30, opacity: 0.95, blur: "blur-[6px]" },
  { variant: "wisp", top: "16%", width: "13vw", duration: 150, delay: -95, opacity: 0.7, blur: "blur-[8px]" },
  { variant: "stratus", top: "27%", width: "48vw", duration: 80, delay: -50, opacity: 0.85, blur: "blur-[7px]" },
  { variant: "wisp", top: "9%", width: "9vw", duration: 170, delay: -120, opacity: 0.5, blur: "blur-[10px]" },
  { variant: "cumulus", top: "40%", width: "22vw", duration: 115, delay: -12, opacity: 0.6, blur: "blur-[10px]" },
  { variant: "stratus", top: "56%", width: "56vw", duration: 92, delay: -70, opacity: 0.35, blur: "blur-[14px]" },
];

/**
 * Cloud silhouettes. Every ellipse is drawn fully opaque so the group
 * flattens into one solid shape — transparency is applied to the whole
 * <svg> element afterwards, which is what keeps overlaps seamless in
 * night mode (per-shape alpha would show every intersection).
 */
const CLOUD_SHAPES: Record<
  CloudVariant,
  { viewBox: string; ellipses: [number, number, number, number][] }
> = {
  // Puffy heap with a flat base
  cumulus: {
    viewBox: "0 0 240 90",
    ellipses: [
      [120, 70, 95, 14],
      [72, 52, 38, 22],
      [122, 38, 46, 28],
      [172, 55, 34, 19],
      [96, 60, 50, 20],
      [152, 62, 42, 17],
    ],
  },
  // Long, thin, layered band
  stratus: {
    viewBox: "0 0 320 60",
    ellipses: [
      [160, 42, 150, 11],
      [85, 33, 62, 10],
      [225, 31, 72, 11],
      [150, 26, 48, 8],
      [280, 40, 38, 8],
    ],
  },
  // Small drifting puff
  wisp: {
    viewBox: "0 0 160 70",
    ellipses: [
      [80, 47, 62, 15],
      [56, 36, 30, 16],
      [104, 33, 32, 18],
      [78, 28, 24, 13],
    ],
  },
};

export function CloudShape({
  variant,
  className,
}: {
  variant: CloudVariant;
  className?: string;
}) {
  const shape = CLOUD_SHAPES[variant];
  return (
    <svg viewBox={shape.viewBox} className={className} aria-hidden>
      <g fill="currentColor">
        {shape.ellipses.map(([cx, cy, rx, ry], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} />
        ))}
      </g>
    </svg>
  );
}

export function Sky({
  atmosphere = 1,
}: {
  atmosphere?: MotionValue<number> | number;
}) {
  return (
    <div className="absolute -inset-x-20 -inset-y-16 overflow-hidden" aria-hidden>
      {/* Day sky */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#a9d0f2_0%,#cbe4f8_55%,#eef4f9_100%)] opacity-100 transition-opacity duration-1000 dark:opacity-0" />
      {/* Night sky */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#050b1a_0%,#0c1731_55%,#0a1020_100%)] opacity-0 transition-opacity duration-1000 dark:opacity-100" />

      {/* Starfield (night) — always at full strength */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-1000 dark:opacity-100">
        {STARS.map((star, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
              animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Atmosphere: sun, moon, clouds — recedes while reading */}
      <motion.div style={{ opacity: atmosphere }} className="absolute inset-0">
        {/* Sun (day) */}
        <div className="absolute right-[10%] top-[16%] opacity-100 transition-all duration-1000 dark:-translate-y-6 dark:opacity-0">
          <div className="absolute -inset-1/2 rounded-full bg-[#ffdf8e]/50 blur-3xl" />
          <div className="absolute -inset-4 rounded-full bg-[#ffe6a3]/60 blur-xl" />
          <div className="relative h-16 w-16 rounded-full bg-[#fff0c0] md:h-24 md:w-24" />
        </div>

        {/* Crescent moon (night) */}
        <div className="absolute right-[10%] top-[16%] translate-y-6 opacity-0 transition-all duration-1000 dark:translate-y-0 dark:opacity-100">
          <div className="absolute -inset-1/2 rounded-full bg-[#c9d8f5]/15 blur-3xl" />
          <div className="relative h-14 w-14 overflow-hidden rounded-full md:h-20 md:w-20">
            <div className="absolute inset-0 rounded-full bg-[#eff3fb]" />
            <div className="absolute -right-2.5 -top-2.5 h-full w-full rounded-full bg-[#0a1226] md:-right-4 md:-top-4" />
          </div>
        </div>

        {/* Clouds — same clouds by day and night, moonlit after dark */}
        {CLOUDS.map((cloud, i) => (
          <div
            key={i}
            className="absolute left-0"
            style={{
              top: cloud.top,
              width: cloud.width,
              opacity: cloud.opacity,
              animation: `cloud-drift ${cloud.duration}s linear ${cloud.delay}s infinite`,
            }}
          >
            <CloudShape
              variant={cloud.variant}
              className={`w-full text-white opacity-100 transition-all duration-1000 dark:text-[#aebfe3] dark:opacity-20 ${cloud.blur}`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
