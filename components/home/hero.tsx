"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { site } from "@/lib/site";
import { useWeather } from "../weather-provider";

const OFFSCREEN = -9999;
const INTRO_SEEN_KEY = "raskar-intro-seen";

/**
 * Splash timeline (single 2.8s clock, all keyframed together):
 *   0.00 – 1.60s  name centered on a blank curtain, letters mask-reveal
 *   1.60 – 2.80s  name glides down to its hero position,
 *                 curtain fades out, page chrome fades in
 */
const INTRO_DURATION = 2.8;
const HOLD = 0.57; // fraction of the timeline spent centered

type IntroState = "pending" | "play" | "skip" | "done";

/**
 * One letter that reacts to cursor proximity:
 * sans letters gain font weight, serif letters lift upward.
 */
function ProximityLetter({
  letter,
  serif,
  delay,
  storm,
  stormIndex,
  mouseX,
  mouseY,
}: {
  letter: string;
  serif: boolean;
  delay: number;
  storm: boolean;
  stormIndex: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const weight = useSpring(410, { stiffness: 260, damping: 26 });
  const lift = useSpring(0, { stiffness: 260, damping: 22 });
  const fontVariationSettings = useTransform(
    weight,
    (w) => `"wght" ${Math.round(w)}`
  );

  function react() {
    if (reduced || !ref.current) return;
    const x = mouseX.get();
    if (x === OFFSCREEN) {
      weight.set(410);
      lift.set(0);
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dist = Math.hypot(
      x - (rect.left + rect.width / 2),
      mouseY.get() - (rect.top + rect.height / 2)
    );
    const range = 300;
    const t = Math.max(0, 1 - dist / range);
    weight.set(410 + t * 310);
    lift.set(serif ? -t * 22 : 0);
  }

  useMotionValueEvent(mouseX, "change", react);
  useMotionValueEvent(mouseY, "change", react);

  // Deterministic per-letter chaos: how far, how high, how much spin
  const flyX = 550 + ((stormIndex * 137) % 450);
  const flyY = -(90 + ((stormIndex * 89) % 170));
  const spin = 45 + ((stormIndex * 61) % 130);

  return (
    <span
      ref={ref}
      className={`inline-block px-[0.12em] -mx-[0.12em] pb-[0.16em] -mb-[0.16em] ${
        storm ? "" : "overflow-hidden"
      }`}
    >
      <motion.span
        aria-hidden
        initial={reduced ? false : { y: "130%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {/* Storm layer: strain, rip away, then sheepishly reassemble */}
        <motion.span
          className="inline-block"
          animate={
            storm
              ? {
                  x: [0, 14, flyX, flyX, 0, 0],
                  y: [0, -8, flyY, flyY, 0, 0],
                  rotate: [0, -5, spin, spin, 0, 0],
                  opacity: [1, 1, 0, 0, 0, 1],
                }
              : { x: 0, y: 0, rotate: 0, opacity: 1 }
          }
          transition={
            storm
              ? {
                  duration: 5.2,
                  times: [0, 0.1, 0.34, 0.55, 0.552, 0.78],
                  delay: stormIndex * 0.14,
                  repeat: Infinity,
                  ease: "easeIn",
                }
              : { duration: 0.5 }
          }
        >
          <motion.span
            className="inline-block"
            style={serif ? { y: lift } : { fontVariationSettings }}
          >
            {letter}
          </motion.span>
        </motion.span>
      </motion.span>
    </span>
  );
}

function InteractiveWord({
  word,
  serif = false,
  baseDelay,
  className,
  storm,
  stormOffset,
  mouseX,
  mouseY,
}: {
  word: string;
  serif?: boolean;
  baseDelay: number;
  className?: string;
  storm: boolean;
  stormOffset: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  return (
    <span className={className} aria-label={word} role="text">
      {word.split("").map((letter, i) => (
        <ProximityLetter
          key={i}
          letter={letter}
          serif={serif}
          delay={baseDelay + i * 0.045}
          storm={storm}
          stormIndex={stormOffset + i}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      ))}
    </span>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const { state: weatherState } = useWeather();

  const [intro, setIntro] = useState<IntroState>("pending");
  const [introOffset, setIntroOffset] = useState(0);
  const nameWrapRef = useRef<HTMLDivElement>(null);
  const introDecision = useRef<"play" | "skip" | null>(null);

  useLayoutEffect(() => {
    // Decide once per mount lifecycle; the ref survives StrictMode's
    // double-invoked effects so the second pass can't flip the decision.
    if (introDecision.current === null) {
      const seen =
        reduced || window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
      introDecision.current = seen ? "skip" : "play";
      if (!seen) window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    }
    if (introDecision.current === "play") {
      const el = nameWrapRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        setIntroOffset(window.innerHeight / 2 - (rect.top + rect.height / 2));
      }
    }
    setIntro(introDecision.current);
  }, [reduced]);

  // Cursor position, shared by letters and the gradient field
  const mouseX = useMotionValue(OFFSCREEN);
  const mouseY = useMotionValue(OFFSCREEN);

  // The name lags behind on scroll — live-up style parallax
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 800], [0, 160]);
  const taglineOpacity = useTransform(scrollY, [0, 350], [1, 0]);

  function onMouseMove(e: React.MouseEvent) {
    if (reduced) return;
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }

  function onMouseLeave() {
    mouseX.set(OFFSCREEN);
    mouseY.set(OFFSCREEN);
  }

  const introActive = intro === "pending" || intro === "play";

  // The hurricane waits politely for the splash intro to finish
  const storm = weatherState === "storm" && !reduced && !introActive;

  // Page chrome (tagline, bottom bar, blobs): hidden while pending,
  // keyframed in sync with the glide while playing, plain fade otherwise.
  const chrome = (skipDelay: number) =>
    intro === "pending"
      ? { animate: { opacity: 0 }, transition: { duration: 0 } }
      : intro === "play"
        ? {
            animate: { opacity: [0, 0, 1] },
            transition: {
              duration: INTRO_DURATION,
              times: [0, 0.62, 1],
              ease: "easeOut" as const,
            },
          }
        : {
            animate: { opacity: 1 },
            transition: { duration: 0.8, delay: skipDelay },
          };

  return (
    <section
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`relative flex min-h-svh flex-col overflow-hidden pt-16 ${
        introActive ? "z-[70]" : ""
      }`}
    >
      {/* Splash curtain — covers everything (incl. nav) until the glide */}
      {introActive && (
        <motion.div
          aria-hidden
          initial={false}
          animate={
            intro === "play" ? { opacity: [1, 1, 0] } : { opacity: 1 }
          }
          transition={
            intro === "play"
              ? {
                  duration: INTRO_DURATION,
                  times: [0, HOLD, 1],
                  ease: "easeInOut",
                }
              : { duration: 0 }
          }
          className="fixed inset-0 z-[60] bg-background"
        />
      )}

      {/* Tagline — synced to the splash, fades as you scroll away */}
      <motion.div
        style={{ opacity: taglineOpacity }}
        className="relative mx-auto w-full max-w-7xl px-5 pt-14 md:px-8 md:pt-20"
      >
        <motion.p
          initial={false}
          {...chrome(0.35)}
          className="max-w-xs text-sm leading-relaxed text-muted md:max-w-sm md:text-base"
        >
          Product designer, seeing design{" "}
          <em className="font-serif italic text-foreground">
            through the lens of business
          </em>
          &nbsp;— function first, delight always.
        </motion.p>
      </motion.div>

      {/* Name — splash-centered at first, then glides home; above the curtain */}
      <motion.div
        style={{ y: reduced ? 0 : nameY }}
        className="relative z-[65] mx-auto mt-auto w-full max-w-[110rem] px-4 pb-2 md:px-8"
      >
        <motion.div
          ref={nameWrapRef}
          initial={false}
          animate={
            intro === "play"
              ? { y: [introOffset, introOffset, 0] }
              : { y: 0 }
          }
          transition={
            intro === "play"
              ? {
                  duration: INTRO_DURATION,
                  times: [0, HOLD, 1],
                  ease: [0.22, 1, 0.36, 1],
                }
              : { duration: 0 }
          }
          onAnimationComplete={() => {
            if (intro === "play") setIntro("done");
          }}
        >
          <h1 className="flex flex-col md:flex-row md:items-baseline md:justify-between">
            <InteractiveWord
              word="Abhijeet"
              baseDelay={0.15}
              storm={storm}
              stormOffset={0}
              mouseX={mouseX}
              mouseY={mouseY}
              className="text-[17.5vw] font-normal leading-[0.95] tracking-[-0.03em] md:text-[12.5vw]"
            />
            <InteractiveWord
              word="Raskar."
              serif
              baseDelay={0.5}
              storm={storm}
              stormOffset={8}
              mouseX={mouseX}
              mouseY={mouseY}
              className="font-serif text-[17.5vw] italic leading-[0.95] tracking-[-0.01em] md:text-[12.5vw]"
            />
          </h1>
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <motion.div
        initial={false}
        {...chrome(0.55)}
        className="relative border-t border-line"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 font-mono text-[11px] uppercase tracking-wider text-muted md:px-8">
          <span className="hidden md:inline">{site.role} · Wati</span>
          <span className="md:hidden">{site.role}</span>
          <span className="flex gap-5">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={site.resumePath}
              download
              className="transition-colors hover:text-accent"
            >
              Resume
            </a>
            <a
              href={`mailto:${site.email}`}
              className="transition-colors hover:text-accent"
            >
              Email
            </a>
          </span>
          <motion.span
            animate={reduced ? undefined : { y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="hidden md:inline"
          >
            Scroll ↓
          </motion.span>
        </div>
      </motion.div>
    </section>
  );
}
