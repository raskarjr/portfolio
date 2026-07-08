"use client";

import { useEffect, useRef, useState } from "react";

const STAGE_W = 1920;
const STAGE_H = 1080;

/** Scales the fixed 1920×1080 inbox diorama to fit its container width. */
export function Stage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / STAGE_W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full" style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
      {scale !== null && (
        <div
          className="origin-top-left"
          style={{ transform: `scale(${scale})`, width: STAGE_W, height: STAGE_H }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
