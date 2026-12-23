"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

const links = ["About", "Projects", "Experience", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header style={{ viewTransitionName: "site-header" }} className={`sticky top-0 z-40 border-b transition-colors ${scrolled || open ? "border-line bg-white" : "border-transparent bg-canvas"}`}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:h-20 md:px-12">
        <a href="/#top" className="font-display font-bold text-[24px] leading-9 tracking-tight">
          Raihan<span className="text-olive">.</span>
        </a>
        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label="Primary" className="hidden gap-8 md:flex">
            {links.map((l) => (
              <a key={l} href={`/#${l.toLowerCase()}`} className="text-[13px] font-medium text-muted underline-offset-4 transition-colors hover:text-ink hover:underline">
                {l}
              </a>
            ))}
          </nav>
          <a href="/#contact" className="rounded-full border border-line bg-white px-4 py-2 text-[13px] font-medium transition-colors hover:border-ink">
            Let&apos;s Talk
          </a>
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
          <a key={l} href={`/#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="py-3 text-sm font-medium">
            {l}
          </a>
        ))}
      </nav>
    </header>
  );
}
