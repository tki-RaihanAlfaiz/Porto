import Icon from "./Icon";
import { CV, wrap } from "./ui";
import Words from "./Words";

const EMAIL = "mailto:raihanalfaiz80@gmail.com";

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-canvas">
      <div className={`${wrap} pt-16 pb-12 md:pt-24`}>
        <div className="grid items-end gap-8 border-b border-char-line pb-14 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 className="words font-display font-bold text-[33px] leading-[38px] tracking-[-0.03em] text-balance md:text-[56px] md:leading-[60px]">
              <Words>Have something meaningful to</Words> <span className="text-char-accent"><Words offset={0.9}>build?</Words></span>
            </h2>
            <p className="max-w-prose text-[17px] leading-7 text-char-muted">I&apos;m always open to thoughtful projects, technical challenges, and opportunities to build useful software.</p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-3">
            <a href={EMAIL} className="group inline-flex items-center justify-center gap-2 rounded-full bg-canvas px-7 py-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-char-accent">
              Let&apos;s Talk
              <Icon name="right" className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={CV} download className="inline-flex items-center justify-center gap-2 rounded-full border border-char-muted px-7 py-3.5 text-[13px] font-medium transition-colors hover:border-canvas hover:bg-char-line">
              Download CV
              <Icon name="down" />
            </a>
            </div>
            <div className="flex gap-6 text-[13px] font-medium text-char-muted">
              {[["Email", EMAIL], ["GitHub", "https://github.com/tki-RaihanAlfaiz"], ["LinkedIn", "https://www.linkedin.com/in/raihanalfaiz"]].map(([label, href]) => (
                <a key={label} href={href} className="py-3 underline decoration-char-line underline-offset-4 hover:text-canvas">{label}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 pt-8 text-sm text-char-muted sm:flex-row">
          <p>Designed &amp; built by Raihan.</p>
          <p>&copy; 2026 Muhammad Raihan Alfaiz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
