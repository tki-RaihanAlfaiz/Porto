import type { Testimonial } from "../lib/testimonials";
import { h2small, wrap } from "./ui";

export default function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="testimonials" className="border-t border-line bg-low">
      <div className={`${wrap} py-16 md:py-24`}>
        <h2 id="testimonials" className={h2small}>What people say</h2>
        <div className={`mt-10 grid gap-10 md:gap-14 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
          {items.map((t) => (
            <figure key={t.name} className="flex flex-col justify-between gap-6 border-t border-olive-dot pt-6">
              <blockquote className="max-w-3xl font-display font-bold text-[21px] leading-[30px] tracking-[-0.01em] text-pretty md:text-[26px] md:leading-9">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="text-[15px]"><span className="font-semibold">{t.name}</span><span className="mt-1 block text-muted">{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
