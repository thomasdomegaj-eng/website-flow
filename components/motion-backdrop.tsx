"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";

export function MotionBackdrop({
  src,
  position = "center",
  strength = 18,
}: {
  src: string;
  position?: string;
  strength?: number;
}) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = layer.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const parent = element.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const viewport = window.innerHeight || 1;

      if (rect.bottom < -120 || rect.top > viewport + 120) return;

      const sectionCenter = rect.top + rect.height / 2;
      const viewportCenter = viewport / 2;
      const offset = Math.max(-1, Math.min(1, (viewportCenter - sectionCenter) / viewport));
      const y = offset * strength;

      element.style.transform = `translate3d(0, ${y}px, 0) scale(1.065)`;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [strength]);

  return (
    <div
      ref={layer}
      aria-hidden="true"
      className="pointer-events-none absolute inset-[-4%] will-change-transform"
      style={{ transform: "translate3d(0, 0, 0) scale(1.065)" }}
    >
      <img
        src={src}
        alt=""
        className="h-full w-full object-cover"
        style={{ objectPosition: position }}
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
