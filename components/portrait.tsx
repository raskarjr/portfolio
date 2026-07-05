"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useSpring,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { site } from "@/lib/site";

export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const reduced = useReducedMotion();

  // Cursor position within the card, 0..1
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(py, [0, 1], [9, -9]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-9, 9]), {
    stiffness: 150,
    damping: 18,
  });

  // Glare sweep follows the cursor
  const glareX = useTransform(px, [0, 1], ["20%", "80%"]);
  const glareY = useTransform(py, [0, 1], ["15%", "85%"]);
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.28), transparent 55%)`
  );

  function onMouseMove(e: React.MouseEvent) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function onMouseLeave() {
    setHovering(false);
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={onMouseLeave}
        style={reduced ? undefined : { rotateX, rotateY }}
        whileHover={reduced ? undefined : { scale: 1.02 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="group relative overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <Image
          src="/abhijeet.jpg"
          alt={`${site.name}, standing in front of a sculpture`}
          width={960}
          height={1280}
          priority
          className="aspect-[3/4] w-full object-cover grayscale-[0.85] transition-[filter] duration-700 ease-out group-hover:grayscale-0 max-md:grayscale-0"
        />

        {/* Glare sweep */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: hovering && !reduced ? 1 : 0,
            background: glare,
          }}
        />

        {/* Caption bar slides up on hover, always visible on touch */}
        <div className="absolute inset-x-0 bottom-0 translate-y-0 bg-gradient-to-t from-black/60 to-transparent p-5 pt-14 transition-transform duration-500 md:translate-y-full md:group-hover:translate-y-0">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/80">
            {site.name} · {site.location}
          </p>
          <p className="mt-1 font-serif text-lg italic text-white">
            Function first. Form always.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
