"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { manifesto } from "@/lib/site";

const ITALIC_WORDS = new Set(["business.", "decisions.", "delight", "stay."]);

type WordSpec = { text: string; italic: boolean };

const words: WordSpec[] = `${manifesto.intro} ${manifesto.body}`
  .split(" ")
  .map((text) => ({ text, italic: ITALIC_WORDS.has(text) }));

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: WordSpec;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(start + 1.5 / total, 1);
  const opacity = useTransform(progress, [start, end], [0.14, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={
        word.italic
          ? "font-serif italic text-accent"
          : undefined
      }
    >
      {word.text}{" "}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });

  if (reduced) {
    return (
      <section className="mx-auto max-w-4xl px-5 py-32 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Manifesto
        </p>
        <p className="mt-8 text-3xl leading-snug md:text-4xl">
          {manifesto.intro} {manifesto.body}
        </p>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[280vh]">
      <div className="sticky top-0 flex h-svh items-center">
        <div className="mx-auto w-full max-w-4xl px-5 md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Manifesto
          </p>
          <p className="mt-8 text-[7.2vw] leading-[1.25] md:text-[2.6rem] md:leading-[1.3] lg:text-[3rem]">
            {words.map((word, i) => (
              <Word
                key={i}
                word={word}
                index={i}
                total={words.length}
                progress={scrollYProgress}
              />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
