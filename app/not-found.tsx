import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CodePortrait from "../components/CodePortrait";
import Header from "../components/Header";
import Icon from "../components/Icon";
import { h2, wrap } from "../components/ui";

export const metadata: Metadata = { title: "Page not found — Muhammad Raihan Alfaiz" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="top" className="relative h-[calc(100svh-64px)] min-h-[600px] overflow-clip bg-ink text-canvas md:h-[calc(100svh-80px)]">
        <p aria-hidden="true" className="absolute inset-x-0 bottom-[43%] text-center font-wordmark text-[min(62vw,68svh)] leading-[0.8] font-extrabold tracking-[-0.02em] text-[#4a5238] select-none md:bottom-[14%]">404</p>
        <div className="absolute bottom-0 left-1/2 aspect-[1493/1400] h-[min(56%,460px)] -translate-x-1/2 md:h-[min(84%,780px)]">
          <Image src="/portrait-laptop.webp" alt="" fill priority sizes="832px" className="object-contain opacity-60" />
          <CodePortrait />
        </div>
        <div className={`${wrap} relative pt-10 md:pt-16`}>
          <h1 className={`${h2} max-w-[11ch]`}>This page does not exist</h1>
          <p className="mt-3 max-w-[30ch] text-[15px] leading-6 text-char-muted">The link may be old or mistyped.</p>
          <Link href="/" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-canvas px-6 text-[13px] font-medium text-ink transition-colors hover:bg-char-accent">
            Back to home
            <Icon name="right" />
          </Link>
        </div>
      </main>
    </>
  );
}
