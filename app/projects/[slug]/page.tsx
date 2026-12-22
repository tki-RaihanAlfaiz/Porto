import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Device from "../../../components/Device";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";
import Icon from "../../../components/Icon";
import Tags from "../../../components/Tags";
import { h2small, wrap } from "../../../components/ui";
import { projects } from "../../../lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} — Muhammad Raihan Alfaiz`, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const facts = [["Client", p.client], ["Role", p.role], ["Period", p.when]].filter(([, v]) => v);

  return (
    <>
      <Header />
      <main id="top">
        <div className="bg-ink text-canvas">
          <div className={`${wrap} pt-8 pb-12 md:pt-12 md:pb-20`}>
            <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-[13px] font-medium text-char-muted hover:text-canvas">
              <Icon name="right" className="rotate-180" />
              All projects
            </Link>
            <h1 className="mt-6 max-w-4xl font-serif text-[44px] leading-[48px] tracking-[-1px] text-balance md:text-[84px] md:leading-[86px] md:tracking-[-2px]">{p.title}</h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-7 text-char-muted">{p.summary}</p>
            <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-6 border-t border-char-line pt-6">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[13px] text-char-muted">{k}</dt>
                  <dd className="mt-1 text-[15px] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {p.story && (
          <div className="border-b border-line bg-low">
            <div className={`${wrap} flex flex-col gap-14 py-16 md:gap-20 md:py-24`}>
              <section className="grid gap-4 lg:grid-cols-12 lg:gap-12">
                <h2 className={`${h2small} lg:col-span-4`}>The problem</h2>
                <p className="max-w-prose text-[19px] leading-8 lg:col-span-8">{p.story.problem}</p>
              </section>
              <section>
                <h2 className={h2small}>Key decisions</h2>
                <ul className="mt-8 grid gap-8 md:grid-cols-3">
                  {p.story.decisions.map((d) => (
                    <li key={d.title} className="border-t border-olive-dot pt-5">
                      <h3 className="text-xl leading-7 font-semibold tracking-tight">{d.title}</h3>
                      <p className="mt-2 text-[15px] leading-6 text-muted">{d.text}</p>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="grid gap-4 lg:grid-cols-12 lg:gap-12">
                <h2 className={`${h2small} lg:col-span-4`}>The result</h2>
                <p className="max-w-prose text-[19px] leading-8 lg:col-span-8">{p.story.result}</p>
              </section>
            </div>
          </div>
        )}

        <section className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-12`}>
          <div className="flex flex-col gap-6 lg:col-span-4">
            <h2 className={h2small}>{p.role ? "What I built" : "What it does"}</h2>
            <Tags items={p.tags} />
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-8">
            {p.built.map((b) => <li key={b} className="py-4 text-[17px] leading-7">{b}</li>)}
          </ul>
        </section>

        <section aria-label="Screens" className="border-t border-line bg-low">
          <div className={`${wrap} grid items-start gap-8 py-16 md:grid-cols-2 md:py-24`}>
            {p.slug === "smart-village" && <div className="md:col-span-2 md:mx-auto md:w-full md:max-w-3xl"><Device /></div>}
            {p.shots.map((s) => (
              <figure key={s.src}>
                <Image src={s.src} alt={s.caption} width={s.w} height={s.h} className={`h-auto w-full rounded-lg border border-line bg-white ${s.h > s.w ? "max-w-[320px]" : ""}`} />
                <figcaption className="mt-3 text-sm text-muted">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Link href={`/projects/${next.slug}`} className="group block border-t border-line hover:bg-white">
          <span className={`${wrap} flex items-center justify-between gap-6 py-10 md:py-14`}>
            <span>
              <span className="text-[13px] text-muted">Next project</span>
              <span className={`${h2small} mt-1 block`}>{next.title}</span>
            </span>
            <Icon name="right" className="!size-8 transition-transform group-hover:translate-x-2" />
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
