"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useEffect } from "react";
import { Sky } from "./home/sky";

/**
 * Site-wide sky backdrop. Fixed behind all content on every page:
 * the gradient and stars are always present; clouds and sun/moon
 * fade back as you scroll into content so text stays effortless
 * to read. Subtle pointer parallax keeps it feeling alive.
 */
export function SkyBackground() {
  const reduced = useReducedMotion();

  const { scrollY } = useScroll();
  const atmosphere = useTransform(scrollY, [0, 700], [1, 0.3]);

  const x = useSpring(0, { stiffness: 40, damping: 20 });
  const y = useSpring(0, { stiffness: 40, damping: 20 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      x.set(((e.clientX - innerWidth / 2) / innerWidth) * 16);
      y.set(((e.clientY - innerHeight / 2) / innerHeight) * 16);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="fixed inset-0 -z-10"
    >
      <Sky atmosphere={reduced ? 0.5 : atmosphere} />
    </motion.div>
  );
}
