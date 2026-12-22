"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { createDepthPortrait, TRAIL } from "./depthPortrait";
import Icon from "./Icon";
import { CV } from "./ui";
import { logos } from "./logos";

const cubes = [
  { logo: "laravel", face: "#ff2d20", ink: "#fff", cls: "[--c:50px] left-[11%] top-[31%] md:[--c:clamp(76px,8.5vw,128px)] md:left-[9%] md:top-auto md:bottom-[13%]", z: "110px", rx: -20, ry: 32, lift: "-140px" },
  { logo: "react", face: "#2e2e2a", ink: "#61dafb", cls: "[--c:58px] right-[9%] top-[9%] md:[--c:clamp(64px,6.6vw,98px)] md:right-[14%] md:top-[13%]", z: "80px", rx: -24, ry: -34, lift: "-70px" },
  { logo: "vue", face: "#35495e", ink: "#42b883", cls: "hidden md:block md:[--c:clamp(68px,7.4vw,112px)] right-[11%] bottom-[24%]", z: "130px", rx: -18, ry: -28, lift: "-200px" },
  { logo: "flutter", face: "#02569b", ink: "#fff", cls: "[--c:36px] right-[17%] top-[31%] md:[--c:clamp(42px,4.2vw,62px)] md:right-auto md:left-[29%] md:top-[20%] lg:top-[15%]", z: "40px", rx: -28, ry: 40, lift: "-50px" },
  { logo: "next", face: "#a6af8c", ink: "#1c1c1a", cls: "hidden lg:block lg:[--c:clamp(42px,4vw,58px)] right-[26%] bottom-[12%]", z: "150px", rx: -22, ry: -42, lift: "-260px" },
  { logo: "typescript", face: "#3178c6", ink: "#fff", cls: "max-md:[@media(max-height:760px)]:hidden [--c:42px] left-[48%] top-[24%] md:[--c:clamp(50px,5vw,74px)] md:left-auto md:right-[5.5%] md:top-[37%]", z: "60px", rx: -22, ry: -30, lift: "-110px" },
  { logo: "javascript", face: "#f7df1e", ink: "#1c1c1a", cls: "max-md:[@media(max-height:760px)]:hidden [--c:38px] left-[37%] top-[38%] md:[--c:clamp(48px,4.8vw,70px)] md:left-[5.5%] md:top-[35%]", z: "60px", rx: -24, ry: 30, lift: "-90px" },
] as const;

// Face rotation and how much light it catches
const sides = [["0deg", "0deg", 1], ["0deg", "90deg", 0.8], ["0deg", "180deg", 0.7], ["0deg", "-90deg", 0.86], ["90deg", "0deg", 1.12], ["-90deg", "0deg", 0.6]] as const;

const CHAIN = TRAIL - 1; // the last circle belongs to the scroll

const ease = (from: number, to: number, v: number) => {
  const t = Math.min(Math.max((v - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
};

export default function Hero() {
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = section.current!;
    const el = track.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let draw: Awaited<ReturnType<typeof createDepthPortrait>> = null;
    let frame = 0;
    let disposed = false;
    // Starts turned, then settles: shows the depth without needing a pointer.
    let x = -1, y = 0.3, s = 0;
    let tx = 0, ty = 0;
    // Reveal: a chain of circles where each one follows the one before it
    const trail = new Float32Array(TRAIL * 3);
    const target = { x: 0.4, y: 0.2, on: false };
    let size = 0;
    let still = 0; // grows while the pointer rests, so the whole laptop comes into view
    let demoStart = 0; // the one-time sweep that shows visitors the effect
    let demoDone = false;

    const moveTrail = (now: number) => {
      if (demoStart && !demoDone && now > demoStart) {
        const t = (now - demoStart) / 2400;
        target.on = t < 0.85;
        // From the face down to the laptop
        target.x = 0.53 - 0.3 * Math.min(t, 1) ** 2;
        target.y = 0.2 + 0.42 * Math.min(t, 1);
        if (t >= 1) demoDone = true;
      }
      if (target.on && size < 0.02) for (let i = 0; i < CHAIN; i++) trail.set([target.x, target.y], i * 3);
      size += ((target.on ? 1 : 0) - size) * 0.09;
      if (!target.on && size < 0.01) size = 0;
      const speed = Math.hypot(target.x - trail[0], target.y - trail[1]);
      still += ((target.on && speed < 0.02 ? 1 : 0) - still) * 0.035;
      for (let i = 0; i < CHAIN; i++) {
        const lead = i ? [trail[i * 3 - 3], trail[i * 3 - 2]] : [target.x, target.y];
        trail[i * 3] += (lead[0] - trail[i * 3]) * 0.38;
        trail[i * 3 + 1] += (lead[1] - trail[i * 3 + 1]) * 0.38;
        trail[i * 3 + 2] = size * (0.2 + 0.2 * still) * (1 - (i / CHAIN) * 0.75);
      }
      // Scrolling floods the whole figure with the developer version
      trail.set([0.53, 0.5, ease(0.03, 0.55, s) * 0.95], CHAIN * 3);
    };

    // 0 when the hero pins, 1 when it lets go
    const progress = () => {
      const pinned = el.offsetHeight - root.offsetHeight;
      return Math.min(Math.max(root.offsetTop / pinned, 0), 1);
    };

    const tick = (now: number) => {
      const ts = progress();
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      s += (ts - s) * 0.14;
      el.style.setProperty("--x", x.toFixed(4));
      el.style.setProperty("--y", y.toFixed(4));
      el.style.setProperty("--s", s.toFixed(4));
      el.style.setProperty("--d", ease(0.3, 0.75, s).toFixed(4));
      moveTrail(now);
      draw?.(x, y, trail, now / 1000);
      const settled = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(ts - s) < 0.002;
      const revealing = draw && (target.on || size > 0 || (demoStart && !demoDone));
      frame = settled && !revealing ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      const c = canvas.current!.getBoundingClientRect();
      target.x = (e.clientX - c.left) / c.height;
      target.y = (e.clientY - c.top) / c.height;
      target.on = target.x > -0.1 && target.x < c.width / c.height + 0.1 && target.y > -0.1;
      demoDone = true;
      wake();
    };
    const onLeave = () => { tx = 0; ty = 0; target.on = false; wake(); };
    const onScroll = () => { if (scrollY < el.offsetHeight * 1.2) wake(); };
    // Without WebGL, or after the GPU drops the context, the plain photo stays.
    const showPhoto = () => { draw = null; canvas.current!.style.opacity = "0"; photo.current!.style.opacity = "1"; };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onMove);
    root.addEventListener("pointercancel", onLeave);
    root.addEventListener("pointerleave", onLeave);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", wake);
    canvas.current!.addEventListener("webglcontextlost", showPhoto);
    wake();
    createDepthPortrait(canvas.current!)
      .then((d) => {
        if (disposed || !d) return;
        draw = d;
        d(x, y, trail, 0);
        demoStart = performance.now() + 900;
        canvas.current!.style.opacity = "1";
        photo.current!.style.opacity = "0";
        wake();
      })
      .catch(() => {});

    const node = canvas.current!;
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onMove);
      root.removeEventListener("pointercancel", onLeave);
      root.removeEventListener("pointerleave", onLeave);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", wake);
      node.removeEventListener("webglcontextlost", showPhoto);
    };
  }, []);

  return (
    <div ref={track} className="hero-track relative motion-safe:h-[200svh]">
    <section ref={section} className="sticky top-16 h-[calc(100svh-64px)] min-h-[560px] overflow-hidden [perspective:1100px] md:top-20 md:h-[calc(100svh-80px)] md:min-h-[600px]">
      <div className="hero-text absolute inset-x-0 top-0 z-10 mx-auto max-w-[1200px] px-5 pt-8 md:px-12 md:pt-14">
        <h1 className="eyebrow"><span className="sr-only">Muhammad Raihan Alfaiz, </span>Full Stack Developer</h1>
        <p className="mt-1 text-[15px] opacity-70">Based in Depok, Indonesia</p>
        <a href={CV} download className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-current px-5 text-[13px] font-medium hover:underline">
          Download CV
          <Icon name="down" />
        </a>
      </div>

      <div className="stage absolute inset-y-0 left-1/2 w-full max-w-[1440px] -ml-[min(50vw,720px)]">
        <div aria-hidden="true" className="layer wordmark inset-x-0 bottom-[calc(min(72%,460px)-170px)] md:bottom-auto md:top-[36%] text-center whitespace-nowrap select-none">
          {[..."PORTFOLIO"].map((c, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{c}</span>)}
        </div>

        {/* Runs past the bottom edge so tilting never shows where the photo ends. */}
        <div className="layer portrait -bottom-10 left-1/2 aspect-[1493/1400] h-[min(72%,460px)] md:h-[min(90%,860px)]">
          <Image ref={photo} src="/portrait.webp" alt="Portrait of Muhammad Raihan Alfaiz" fill preload unoptimized className="object-contain" />
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0" />
        </div>

        {cubes.map((c) => (
          <div key={c.logo} aria-hidden="true" className={`layer cube ${c.cls}`} style={{ "--z": c.z, "--rx": `${c.rx}deg`, "--ry": `${c.ry}deg`, "--lift": c.lift } as CSSProperties}>
            {sides.map(([x, y, light]) => (
              <div key={x + y} style={{ background: c.face, color: c.ink, filter: `brightness(${light})`, transform: `rotateX(${x}) rotateY(${y}) translateZ(calc(var(--c) / 2))` }}>
                <svg viewBox="0 0 24 24" fill="currentColor"><path d={logos[c.logo]} /></svg>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div aria-hidden="true" className="hero-floor pointer-events-none absolute inset-x-0 bottom-0 h-1/4" />

      <a href="#projects" className="hero-text absolute right-3 bottom-3 z-10 flex min-h-11 min-w-11 items-center justify-center gap-2 text-[13px] font-medium hover:underline md:right-[max(3rem,calc(50%-552px))] md:bottom-6">
        <span className="sr-only md:not-sr-only">Scroll down</span>
        <Icon name="down" />
      </a>
    </section>
    </div>
  );
}
