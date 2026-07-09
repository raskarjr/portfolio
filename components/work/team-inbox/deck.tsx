"use client";

import { AnimatePresence, motion } from "motion/react";
import { Children, useCallback, useEffect, useState } from "react";

const variants = {
  enter: (dir: number) => ({ x: dir * 64, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -64, opacity: 0 }),
};

/** The case study as a slide deck: ← → (buttons or keyboard) is the only
 *  way through. Each child is one slide, centered on a fixed viewport. */
export function Deck({ children }: { children: React.ReactNode }) {
  const slides = Children.toArray(children);
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);

  const go = useCallback(
    (delta: number) => {
      setState(([i]) => {
        const next = Math.min(Math.max(i + delta, 0), slides.length - 1);
        return next === i ? [i, delta] : [next, delta];
      });
    },
    [slides.length],
  );

  // Deep-link straight to a slide (?slide=6, 1-based) — handy while the
  // walkthrough is being authored, harmless in production.
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("slide"));
    if (Number.isFinite(n) && n > 0) {
      setState([Math.min(n - 1, slides.length - 1), 0]);
    }
  }, [slides.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative min-h-0 flex-1">
        <AnimatePresence custom={dir} initial={false}>
          <motion.div
            key={index}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: dir === 0 ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center overflow-hidden px-5 md:px-8"
          >
            {slides[index]}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between px-5 pb-6 pt-2 md:px-8">
        <p className="font-mono text-xs tracking-widest text-muted">
          {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label="Back"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-foreground disabled:pointer-events-none disabled:opacity-30"
          >
            ←
          </button>
          <button
            onClick={() => go(1)}
            disabled={index === slides.length - 1}
            aria-label="Forward"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-foreground disabled:pointer-events-none disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
