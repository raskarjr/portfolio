"use client";

import { useEffect, useRef, useState } from "react";

const STAGE_W = 1920;
const STAGE_H = 1080;

/**
 * Scales the fixed 1920×1080 inbox diorama to the largest size that fits
 * its container — both axes, like object-fit: contain. The parent must
 * have a definite height (it fills a slide, not a scroll page).
 * `frameClassName` styles the frame that hugs the scaled inbox exactly.
 */
export function Stage({
  children,
  frameClassName,
}: {
  children: React.ReactNode;
  frameClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () =>
      setScale(Math.min(el.clientWidth / STAGE_W, el.clientHeight / STAGE_H));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex h-full w-full items-center justify-center">
      {scale !== null && scale > 0 && (
        <div
          className={frameClassName}
          style={{ width: STAGE_W * scale, height: STAGE_H * scale }}
        >
          {/* transform shrinks the visual only; the frame above provides
              the real layout box and clips the 1920×1080 layout overflow */}
          <div
            className="origin-top-left"
            style={{ transform: `scale(${scale})`, width: STAGE_W, height: STAGE_H }}
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
