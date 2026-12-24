"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const links = ["Projects", "About", "Experience", "Contact"]; // same order as the page

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [active, setActive] = useState("");
  const [bar, setBar] = useState({ left: 0, width: 0 });
  const nav = useRef<HTMLElement>(null);
  const holdUntil = useRef(0);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Leaves while reading down, returns on the way up. A menu click keeps it, so the marker can be seen moving.
      if (Math.abs(y - last) > 4 || y < 200) {
        setAway(y > last && y > 200 && performance.now() > holdUntil.current);
        last = y;
      }
      const atEnd = y > 0 && innerHeight + y >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? "Contact" : links.findLast((l) => {
        const section = document.getElementById(l.toLowerCase());
        return section && section.getBoundingClientRect().top <= innerHeight * 0.45;
      });
      setActive(current ?? (pathname.startsWith("/projects/") ? "Projects" : ""));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Also measures again when the font loads or the menu appears at a wider size
  useEffect(() => {
    const node = nav.current!;
    const observer = new ResizeObserver(() => {
      const link = node.querySelector<HTMLElement>("[aria-current]");
      if (link) setBar({ left: link.offsetLeft, width: link.offsetWidth });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      onClick={() => { holdUntil.current = performance.now() + 1600; }}
      className={`sticky top-0 z-40 border-b transition duration-300 focus-within:translate-y-0 motion-reduce:transition-none ${away && !open ? "-translate-y-full" : ""} ${scrolled || open ? "border-line bg-white" : "border-transparent bg-canvas"}`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:h-20 md:px-12">
        <Link href="/#top" className="font-display font-bold text-[24px] leading-9 tracking-tight">
          Raihan<span className="text-olive">.</span>
        </Link>
        <div className="flex items-center gap-2 md:gap-6">
          <nav ref={nav} aria-label="Primary" className="relative hidden md:flex">
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 rounded-full bg-olive-soft transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.3,0,0,1)] motion-reduce:transition-none ${active ? "" : "opacity-0"}`}
              style={{ width: bar.width, transform: `translateX(${bar.left}px)` }}
            />
            {links.map((l) => (
              <Link
                key={l}
                href={`/#${l.toLowerCase()}`}
                aria-current={active === l ? "location" : undefined}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:text-ink ${active === l ? "text-ink" : "text-muted"}`}
              >
                {l}
              </Link>
            ))}
          </nav>
          <Link href="/#contact" className="rounded-full border border-line bg-white px-4 py-2 text-[13px] font-medium transition-colors hover:border-ink">
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-full border border-line bg-white md:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" className={`${open ? "flex" : "hidden"} flex-col border-t border-line px-5 py-2 md:hidden`}>
        {links.map((l) => (
          <Link
            key={l}
            href={`/#${l.toLowerCase()}`}
            aria-current={active === l ? "location" : undefined}
            onClick={() => setOpen(false)}
            className={`py-3 text-sm font-medium ${active === l ? "text-olive underline underline-offset-4" : ""}`}
          >
            {l}
          </Link>
        ))}
      </nav>
    </header>
  );
}
