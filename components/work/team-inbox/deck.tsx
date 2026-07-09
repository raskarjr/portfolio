"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const variants = {
  enter: (dir: number) => ({ x: dir * 64, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -64, opacity: 0 }),
};

/**
 * The case study's beat engine: ← → (buttons or keyboard) is the only way
 * through. Each index is one beat; `sectionKey` groups beats into scenes —
 * when two consecutive beats share a key, the scene stays mounted and
 * animates internally (that's how the ship persists while planks swap)
 * instead of sliding out.
 */
export function Deck({
  count,
  sectionKey,
  render,
}: {
  count: number;
  sectionKey: (index: number) => string;
  render: (index: number) => React.ReactNode;
}) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);

  const go = useCallback(
    (delta: number) => {
      setState(([i]) => {
        const next = Math.min(Math.max(i + delta, 0), count - 1);
        return next === i ? [i, delta] : [next, delta];
      });
    },
    [count],
  );

  // Deep-link straight to a beat (?slide=6, 1-based) — handy while the
  // walkthrough is being authored, harmless in production.
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("slide"));
    if (Number.isFinite(n) && n > 0) {
      setState([Math.min(n - 1, count - 1), 0]);
    }
  }, [count]);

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
            key={sectionKey(index)}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: dir === 0 ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center overflow-hidden px-5 md:px-8"
          >
            {render(index)}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between px-5 pb-6 pt-2 md:px-8">
        <p className="font-mono text-xs tracking-widest text-muted">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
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
            disabled={index === count - 1}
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
