import { ViewTransition, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import CountUp from "../components/CountUp";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Icon from "../components/Icon";
import Tags from "../components/Tags";
import Testimonials from "../components/Testimonials";
import Visual from "../components/Visual";
import { h2, h2small, wrap } from "../components/ui";
import Words from "../components/Words";
import { projects } from "../lib/projects";
import { testimonials } from "../lib/testimonials";

const timeline = [
  { when: "2026 — Present", type: "Full-time", role: "Software Engineer", org: "BRT", text: "Developing and maintaining business applications, implementing workflow-based features, and integrating enterprise systems with SAP Business One." },
  { when: "Apr 2026 — Aug 2026", type: "Remote", role: "Fullstack Web Developer", org: "Innovation Project", text: "Developed and maintained enterprise ERP and Vehicle Tracking applications using Next.js, Laravel, and CodeIgniter, and managed Linux VPS deployment and monitoring." },
  { when: "Aug 2025 — Dec 2025", role: "Fullstack Developer", org: "PT Citiasia International", text: "Developed RESTful APIs with Laravel for web and mobile, built admin dashboards and landing pages, and implemented authentication and role-based access control." },
  { when: "May 2025 — Aug 2026", type: "Freelance", role: "Fullstack Developer", org: "PT WIF Solusi Bersama", text: "Built a Sales Management System with Quotation, Purchase Order, and Invoice modules on a modular Laravel architecture." },
  { when: "Feb 2025 — Jun 2025", type: "Freelance", role: "Fullstack Developer", org: "PT Tata Data Global", text: "Led end-to-end development of a custom Accounting Information System with financial modules, Excel import/export, and permission management." },
  { when: "Sep 2024 — Jan 2025", role: "Fullstack Developer (SISTER-BKD)", org: "Kemendikti Saintek", text: "Developed and optimized the BKD dashboard, its database integration, and its filtering and reporting features." },
  { when: "Mar 2024 — Aug 2024", role: "Junior Web Developer", org: "ITIC Jakarta Global University", text: "Developed and maintained web applications, and handled troubleshooting, debugging, and testing." },
  { when: "Jan 2021 — Jul 2021", type: "Internship", role: "Web Developer", org: "Jakarta Global University", text: "Improved the performance of the Lecturer Workload (BKD) application by 30% and built a landing page for the Informatics Engineering program." },
  { when: "Sep 2022 — Aug 2026", type: "Education", role: "Bachelor of Informatics Engineering", org: "Jakarta Global University", text: "GPA 3.91 / 4.00. Thesis: a white-label smart village platform using microservices architecture (case study: PT Citiasia, Inc.).", edu: true },
  { when: "Jul 2019 — Jun 2022", type: "Education", role: "Software Engineering", org: "SMK Plus Pelita Nusantara", text: "2nd best student in the Software Engineering program.", edu: true },
];

const leadership = [
  { role: "Vice Chairman", org: "HIMATIF, 2024 — 2025", text: "Helped oversee daily operations and annual programs across 6 departments, and served as a liaison between students, faculty, and external stakeholders." },
  { role: "Head of Leadership Training Program", org: "HIMATIF", text: "Led a 36-member committee and delivered the training for 40+ participants, from planning and budgeting to evaluation." },
  { role: "Event Coordinator, IT's Day", org: "HIMATIF", text: "Coordinated scheduling, logistics, and committee assignments for 100+ participants, together with sponsors and guest speakers." },
];

const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Vue.js", "Nuxt", "Tailwind CSS"],
  Backend: ["PHP", "Laravel", "CodeIgniter", "Node.js", "NestJS", "REST API"],
  Database: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server"],
  Mobile: ["Flutter", "Dart"],
  "DevOps & Tools": ["Git", "Docker", "Linux", "Nginx", "VPS", "Postman", "Swagger", "SAP Business One Service Layer"],
};

// The four latest jobs and the degree stay visible
const recent = [...timeline.slice(0, 4), timeline[8]];
const earlier = timeline.filter((t) => !recent.includes(t));

const revision = [["Quantity", "120", "145"], ["Unit price", "Rp 85.000", "Rp 82.500"], ["Delivery", "12 May", "19 May"]];

const steps = [
  { icon: "shield", name: "Business Validation", text: "Each change is checked against business rules." },
  { icon: "users", name: "Approval Workflow", text: "Approvers review the revision step by step." },
  { icon: "sync", name: "SAP B1 Service Layer", text: "The approved order syncs to SAP Business One." },
] as const;

const village = projects[0];
const featured = projects.slice(1, 5);
const more = projects.slice(5);

// Taken from the CV
const stats = [
  { value: "30%", label: "performance gain on the Lecturer Workload (BKD) application" },
  { value: "17", label: "LLDIKTI regions covered by the SISTER-BKD report filters" },
  { value: "3.91", label: "GPA out of 4.00, Informatics Engineering" },
];

const card = "relative rounded-xl border border-line bg-white text-ink p-5 transition-colors hover:border-muted md:p-7";

function ProjectLink({ slug, title }: { slug: string; title: string }) {
  return (
    <Link href={`/projects/${slug}`} className="group inline-flex min-h-11 items-center gap-2 text-[13px] font-medium after:absolute after:inset-0 after:rounded-xl hover:text-olive">
      View Project<span className="sr-only">: {title}</span>
      <Icon name="right" className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Timeline({ items }: { items: typeof timeline }) {
  return (
    <ol className="timeline relative flex flex-col gap-9 border-l border-line pl-7">
      {items.map((t) => (
        <li key={t.role + t.org} className="relative grid gap-2 sm:grid-cols-8 sm:gap-6">
          <span aria-hidden="true" className={`dot absolute top-1 -left-[33px] size-2.5 rounded-full ring-4 ring-canvas ${t.edu ? "border-2 border-olive-dot bg-white" : "bg-olive-dot"}`} />
          <div className="sm:col-span-3">
            <p className="eyebrow text-olive">{t.when}</p>
            {t.type && <p className="mt-1 text-sm text-muted">{t.type}</p>}
          </div>
          <div className="sm:col-span-5">
            <h3 className="text-xl leading-7 font-semibold tracking-tight">{t.role}</h3>
            <p className="text-[13px] font-medium text-olive">{t.org}</p>
            <p className="mt-2 text-[15px] leading-6 text-muted">{t.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function OrderFlow() {
  return (
    <div className="grid gap-8 rounded-lg bg-ink p-5 text-canvas sm:grid-cols-2 sm:items-center md:p-8 lg:col-span-7">
      <div className="rounded-lg bg-canvas p-5 text-ink sm:-rotate-2">
        <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
          <p className="font-semibold">Order revision</p>
          <p className="text-xs text-muted">Example data</p>
        </div>
        <dl className="divide-y divide-line">
          {revision.map(([field, before, after]) => (
            <div key={field} className="py-3">
              <dt className="text-xs text-muted">{field}</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-2 text-sm tabular-nums">
                <del className="text-muted"><span className="sr-only">From </span>{before}</del>
                <Icon name="right" className="size-3.5 text-muted" />
                <ins className="rounded bg-olive-soft px-1.5 py-0.5 font-semibold no-underline"><span className="sr-only">to </span>{after}</ins>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <ol>
        {steps.map((s, i) => (
          <li key={s.name} className="relative flex gap-4 pb-7 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute top-10 bottom-0 left-[19px] w-0.5 bg-char-line">
                <span className="flow-line block h-full bg-char-accent" />
              </span>
            )}
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-char-accent text-ink"><Icon name={s.icon} /></span>
            <div>
              <h4 className="text-[15px] font-semibold">{s.name}</h4>
              <p className="mt-1 text-sm leading-5 text-char-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <Header />
      <ViewTransition enter="page" exit="page" default="none">
      <main id="top">
        <Hero />

        <section id="projects" className="bg-ink text-canvas">
        <div className={`${wrap} py-16 md:py-24`}>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className={`${h2} words`}><Words>Selected Work</Words></h2>
            <p className="max-w-sm text-[15px] leading-6 text-char-muted">Systems for villages, campuses, laboratories, government, and business.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <article id={village.slug} className={`${card} grid items-center gap-6 lg:col-span-12 lg:grid-cols-12 lg:gap-8`}>
              <Visual project={village} className="lg:col-span-7" />
              <div className="flex flex-col gap-4 lg:col-span-5">
                <p className="eyebrow text-olive">PT Citiasia International</p>
                <h3 className={h2small}>Smart Village Ecosystem</h3>
                <p className="text-[15px] leading-6 text-muted">End-to-end development of a web and mobile platform for villages: an admin dashboard, a public web profile, and REST APIs for the marketplace and community modules.</p>
                <ul className="list-disc space-y-2 border-t border-line pt-4 pl-4 text-sm text-muted marker:text-olive-dot">
                  <li>Interactive data visualization for village statistics</li>
                  <li>Public complaints, community management, and a CMS for news and tourism</li>
                </ul>
                <Tags items={village.tags} />
                <ProjectLink slug={village.slug} title={village.title} />
              </div>
            </article>

            <article className={`${card} grid items-center gap-6 lg:col-span-12 lg:grid-cols-12 lg:gap-8`}>
              <div className="flex flex-col gap-4 lg:col-span-5">
                <p className="eyebrow text-olive">BRT</p>
                <h3 className={h2small}>Sales Order Change Management</h3>
                <p className="text-[15px] leading-6 text-muted">A workflow-driven system for managing sales order revisions, multi-step business validations, and real-time synchronization with SAP Business One.</p>
                <Tags items={["Nuxt", "Vue", "SAP Business One", "SQL Server"]} />
              </div>
              <OrderFlow />
            </article>

            {featured.map((p, i) => (
              <article key={p.slug} id={p.slug} className={`${card} flex flex-col gap-4 ${i % 4 === 0 || i % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5"}`}>
                <Visual project={p} />
                <div>
                  <p className="eyebrow text-olive">{p.client}</p>
                  <h3 className="mt-1 font-display font-bold text-[22px] leading-7 tracking-[-0.02em] md:text-[26px] md:leading-8">{p.title}</h3>
                </div>
                <p className="max-w-prose text-[15px] leading-6 text-muted">{p.summary}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
                  <Tags items={p.tags} />
                  <ProjectLink slug={p.slug} title={p.title} />
                </div>
              </article>
            ))}
          </div>

          <h3 className={`${h2small} mt-16 mb-8 md:mt-24 words`}><Words>More projects</Words></h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {more.map((p) => (
              <article key={p.slug} id={p.slug} className={`${card} flex flex-col gap-4`}>
                <Visual project={p} />
                <div>
                  <p className="eyebrow text-olive">{p.client}</p>
                  <h4 className="mt-1 font-display font-bold text-[22px] leading-7 tracking-[-0.02em]">{p.title}</h4>
                </div>
                <p className="text-[15px] leading-6 text-muted">{p.summary}</p>
                <div className="mt-auto"><ProjectLink slug={p.slug} title={p.title} /></div>
              </article>
            ))}
          </div>
        </div>
        </section>

        <section id="about" className="border-y border-line bg-low">
          <div className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-12`}>
            <div className="lg:col-span-5">
              <h2 className={`${h2} words text-balance`}><Words>Curiosity drives the code. Purpose drives the product.</Words></h2>
              <ul className="mt-5 flex flex-col gap-3 border-t border-line pt-5 text-[15px] text-muted">
                <li className="flex items-center gap-2"><Icon name="pin" className="text-olive" />Based in Depok, Indonesia</li>
                <li className="flex items-center gap-2"><Icon name="school" className="text-olive" />Informatics Engineering</li>
                <li className="flex items-center gap-2"><Icon name="code" className="text-olive" />Full-stack web and mobile development</li>
              </ul>
            </div>
            <div className="flex flex-col gap-5 text-[17px] leading-7 lg:col-span-7 lg:pl-6">
              <p className="words max-w-prose"><Words effect="light">I am an Informatics Engineering graduate from Jakarta Global University with a 3.91/4.00 GPA, specializing in full-stack web and mobile development. I work with Laravel, NestJS, React, Next.js, Vue.js, and Flutter.</Words></p>
              <p className="words max-w-prose text-muted"><Words effect="light">I have hands-on experience designing scalable RESTful APIs, integrating complex frontend-backend systems, and developing enterprise-level projects. I currently work as a Software Engineer at BRT.</Words></p>
              <div className="mt-2 flex flex-col justify-between gap-4 rounded-xl border border-line bg-white px-6 py-5 sm:flex-row sm:items-center">
                <p className="text-[15px]">My coding style reflects my personality.</p>
                <p className="shrink-0 font-display font-bold text-[24px] leading-8 tracking-[-0.02em]">M. Raihan A.</p>
              </div>
            </div>
            <dl className="mt-4 grid gap-8 border-t border-line pt-10 sm:grid-cols-3 lg:col-span-12">
              {stats.map((s) => (
                <div key={s.value} className="flex flex-col-reverse justify-end gap-2">
                  <dt className="max-w-[26ch] text-[15px] leading-6 text-muted">{s.label}</dt>
                  <dd className="font-display font-bold text-[64px] leading-none tracking-[-0.04em] tabular-nums md:text-[88px]"><CountUp value={s.value} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-12`}>
          <div className="flex flex-col gap-6 self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 className={`${h2small} words`}><Words>{"Experience & Education"}</Words></h2>
            <Image src="/magang-merdeka.webp" alt="Raihan at the closing event of Magang Merdeka Batch 7, Ditjen Diktisaintek" width={650} height={864} className="h-auto w-full max-w-[320px] rounded-xl" />
          </div>
          <div className="lg:col-span-8">
            <Timeline items={recent} />
            <details className="more group mt-9">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-line bg-white px-5 text-[13px] font-medium hover:border-ink [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Show {earlier.length} earlier roles and schools</span>
                <span className="hidden group-open:inline">Show less</span>
                <Icon name="down" className="transition-transform duration-500 group-open:rotate-180" />
              </summary>
              <div className="mt-9"><Timeline items={earlier} /></div>
            </details>
          </div>
        </section>

        <section id="leadership" className="border-t border-line">
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 className={`${h2small} words`}><Words>Leadership</Words></h2>
            <p className="mt-3 max-w-prose text-[15px] leading-6 text-muted">Himpunan Mahasiswa Teknik Informatika (HIMATIF), the Informatics Engineering student association at Jakarta Global University.</p>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {leadership.map((l, i) => (
                <li key={l.role} style={{ "--i": i } as CSSProperties} className="lift border-t border-olive-dot pt-5">
                  <h3 className="text-xl leading-7 font-semibold tracking-tight">{l.role}</h3>
                  <p className="mt-1 text-[13px] font-medium text-olive">{l.org}</p>
                  <p className="mt-3 text-[15px] leading-6 text-muted">{l.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Testimonials items={testimonials} />

        <section id="skills" className="border-t border-line">
          <div className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-12`}>
            <h2 className={`${h2small} words lg:col-span-4`}><Words>Tools I work with</Words></h2>
            <div className="divide-y divide-line border-y border-line lg:col-span-8">
              {Object.entries(skills).map(([name, items]) => (
                <div key={name} className="lift grid gap-3 py-4 sm:grid-cols-12 sm:items-center">
                  <h3 className="eyebrow text-muted sm:col-span-3">{name}</h3>
                  <div className="sm:col-span-9"><Tags items={items} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </ViewTransition>

      <Footer />
    </>
  );
}
