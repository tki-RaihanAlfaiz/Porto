"use client";

import { useEffect, useRef } from "react";

/** Counts from zero the first time the number scrolls into view. The server renders the final value. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || node.getBoundingClientRect().top < innerHeight) return;
    const digits = value.match(/\.(\d+)/)?.[1].length ?? 0;
    const suffix = value.replace(/[\d.]/g, "");
    const end = parseFloat(value);
    let frame = 0;
    const show = (v: number) => { node.textContent = v.toFixed(digits) + suffix; };
    show(0);
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(Math.max((now - start) / 1500, 0), 1);
        show(end * (1 - (1 - t) ** 4));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    seen.observe(node);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      show(end);
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="inline-block">{value}</span>
    </>
  );
}
