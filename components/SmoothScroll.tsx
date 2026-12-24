"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Eased wheel and keyboard scrolling, plus gliding jumps to sections. Touch and reduced motion stay native. */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, smoothKeyboard: true, stopInertiaOnNavigate: true });

    // Runs before next/link, which then sees defaultPrevented and leaves the jump to Lenis
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
      if (!link || link.origin !== location.origin || link.pathname !== location.pathname) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, "", link.hash);
      // Next frame: closing the mobile menu moves the page
      requestAnimationFrame(() => {
        lenis.scrollTo(link.hash === "#top" ? 0 : target, { duration: 1.3, easing: (t) => 1 - (1 - t) ** 4 });
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      });
    };
    window.addEventListener("click", onClick, { capture: true });
    return () => {
      window.removeEventListener("click", onClick, { capture: true });
      lenis.destroy();
    };
  }, []);

  return null;
}
