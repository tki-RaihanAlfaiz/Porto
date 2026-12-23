"use client";

import { useEffect, useRef } from "react";
import { createDepthPortrait, TRAIL } from "./depthPortrait";

/** The hero portrait with the code version fully revealed. The photo below it stays if WebGL is missing. */
export default function CodePortrait() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvas.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trail = new Float32Array(TRAIL * 3);
    trail.set([0.53, 0.5, 0.95]);
    let frame = 0, disposed = false, x = 0, y = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
    };
    const hide = () => { cancelAnimationFrame(frame); node.style.opacity = "0"; };

    createDepthPortrait(node).then((draw) => {
      if (disposed || !draw) return;
      const tick = (now: number) => {
        x += (tx - x) * 0.06;
        y += (ty - y) * 0.06;
        draw(x, y, trail, now / 1000);
        if (!still) frame = requestAnimationFrame(tick);
      };
      tick(0);
      node.style.opacity = "1";
    }).catch(() => {});
    if (!still) addEventListener("pointermove", onMove);
    node.addEventListener("webglcontextlost", hide);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      node.removeEventListener("webglcontextlost", hide);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0 transition-opacity duration-500" />;
}
