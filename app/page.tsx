import Image from "next/image";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Icon from "../components/Icon";

const PORTFOLIO = "https://bit.ly/Portfolio_RaihanAlfaiz";
const EMAIL = "mailto:raihanalfaiz80@gmail.com";

const projects = [
  { img: "/sister-bkd.webp", alt: "SISTER dashboard with a map of lecturer workload data across Indonesia", client: "Kemendikti Saintek", title: "SISTER-BKD", text: "A lecturer workload (BKD) dashboard for reporting and data analysis, with filters for PTN-BH, PTN-BLU, and PTS LLDIKTI across regions 1–17.", tags: ["Laravel", "Dashboard", "Data Reporting"], wide: true },
  { img: "/accounting.webp", alt: "Worksheet page of the accounting system for PT Tata Data Global", client: "PT Tata Data Global", title: "Accounting Information System", text: "General Ledger, Worksheet, Income Statement, and Balance Sheet in one system, with Excel import/export and automated ledger mapping.", tags: ["Excel Import/Export", "RBAC", "Reporting"] },
  { img: "/sales-management.webp", alt: "Public home page of PT WIF Solusi Bersama", client: "PT WIF Solusi Bersama", title: "Sales Management System", text: "A sales system for industrial diesel fuel distribution. Quotation, Purchase Order, and Invoice modules share one document workflow with automated reminders.", tags: ["Laravel", "Blade", "REST API"] },
  { img: "/albiker.webp", alt: "Albiker store home page with a motorcycle banner and sign-up form", client: "E-Commerce", title: "Albiker", text: "An online store for motorcycle riding gear, with product pages, a shopping cart, and an admin form for managing products.", tags: ["Product Catalog", "Shopping Cart", "Admin Panel"], wide: true, top: true },
];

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

const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Vue.js", "Nuxt", "Tailwind CSS"],
  Backend: ["PHP", "Laravel", "CodeIgniter", "Node.js", "NestJS", "REST API"],
  Database: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server"],
  Mobile: ["Flutter", "Dart"],
  "DevOps & Tools": ["Git", "Docker", "Linux", "Nginx", "VPS", "Postman", "Swagger", "SAP Business One Service Layer"],
};

const revision = [["Quantity", "120", "145"], ["Unit price", "Rp 85.000", "Rp 82.500"], ["Delivery", "12 May", "19 May"]];

const steps = [
  { icon: "shield", name: "Business Validation", text: "Each change is checked against business rules." },
  { icon: "users", name: "Approval Workflow", text: "Approvers review the revision step by step." },
  { icon: "sync", name: "SAP B1 Service Layer", text: "The approved order syncs to SAP Business One." },
] as const;

const wrap = "mx-auto max-w-[1200px] px-5 md:px-12";
const card = "rounded-xl border border-line bg-white p-5 transition-colors hover:border-muted md:p-7";
const h2 = "font-serif text-[32px] leading-[38px] tracking-[-0.5px] md:text-[52px] md:leading-[58px] md:tracking-[-1px]";
const h2small = "font-serif text-[28px] leading-[34px] md:text-[40px] md:leading-[46px]";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => <li key={t} className="rounded-full border border-line bg-low px-3 py-1 text-[13px] font-medium">{t}</li>)}
    </ul>
  );
}

function ProjectLink({ title }: { title: string }) {
  return (
    <a href={PORTFOLIO} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 text-[13px] font-medium hover:text-olive">
      View Project<span className="sr-only">: {title}</span>
      <Icon name="right" className="transition-transform group-hover:translate-x-1" />
    </a>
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
      <main id="top">
        <Hero />

        <section id="projects" className={`${wrap} py-16 md:py-24`}>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className={h2}>Selected Work</h2>
            <p className="max-w-sm text-[15px] leading-6 text-muted">Village platforms, order workflows, government reporting, accounting, and e-commerce systems.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <article className={`${card} grid items-center gap-6 lg:col-span-12 lg:grid-cols-12 lg:gap-8`}>
              <div className="grid grid-cols-12 items-center gap-3 rounded-lg border border-line bg-low p-3 md:p-5 lg:col-span-7">
                <div className="col-span-7 flex flex-col gap-3">
                  <Image src="/village-web.webp" alt="Public village website for Desa Citimun" width={448} height={281} className="h-auto w-full rounded border border-line" />
                  <Image src="/village-dashboard.webp" alt="e-Village admin dashboard with village statistics" width={389} height={245} className="h-auto w-full rounded border border-line" />
                </div>
                <Image src="/village-mobile.webp" alt="Village mobile app home screen" width={422} height={499} className="col-span-5 h-auto w-full" />
              </div>
              <div className="flex flex-col gap-4 lg:col-span-5">
                <p className="eyebrow text-olive">PT Citiasia International</p>
                <h3 className={h2small}>Smart Village Ecosystem</h3>
                <p className="text-[15px] leading-6 text-muted">End-to-end development of a web and mobile platform for villages: an admin dashboard, a public web profile, and REST APIs for the marketplace and community modules.</p>
                <ul className="list-disc space-y-2 border-t border-line pt-4 pl-4 text-sm text-muted marker:text-olive-dot">
                  <li>Interactive data visualization for village statistics</li>
                  <li>Public complaints, community management, and a CMS for news and tourism</li>
                </ul>
                <Tags items={["Laravel", "REST API", "RBAC", "Swagger"]} />
                <ProjectLink title="Smart Village Ecosystem" />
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

            {projects.map((p) => (
              <article key={p.title} className={`${card} flex flex-col gap-4 ${p.wide ? "lg:col-span-7" : "lg:col-span-5"}`}>
                <div className="relative h-[190px] overflow-hidden rounded-lg border border-line md:h-[260px]">
                  <Image src={p.img} alt={p.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className={`object-cover ${p.top ? "object-top" : "object-left-top"}`} />
                </div>
                <div>
                  <p className="eyebrow text-olive">{p.client}</p>
                  <h3 className="mt-1 font-serif text-[26px] leading-8 md:text-[30px] md:leading-9">{p.title}</h3>
                </div>
                <p className="max-w-prose text-[15px] leading-6 text-muted">{p.text}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
                  <Tags items={p.tags} />
                  <ProjectLink title={p.title} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="border-y border-line bg-low">
          <div className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-12`}>
            <div className="lg:col-span-5">
              <h2 className={`${h2} text-balance`}>Curiosity drives the code. Purpose drives the product.</h2>
              <ul className="mt-5 flex flex-col gap-3 border-t border-line pt-5 text-[15px] text-muted">
                <li className="flex items-center gap-2"><Icon name="pin" className="text-olive" />Based in Depok, Indonesia</li>
                <li className="flex items-center gap-2"><Icon name="school" className="text-olive" />Informatics Engineering</li>
                <li className="flex items-center gap-2"><Icon name="code" className="text-olive" />Full-stack web and mobile development</li>
              </ul>
            </div>
            <div className="flex flex-col gap-5 text-[17px] leading-7 lg:col-span-7 lg:pl-6">
              <p className="max-w-prose">I am an Informatics Engineering graduate from Jakarta Global University with a 3.91/4.00 GPA, specializing in full-stack web and mobile development. I work with Laravel, NestJS, React, Next.js, Vue.js, and Flutter.</p>
              <p className="max-w-prose text-muted">I have hands-on experience designing scalable RESTful APIs, integrating complex frontend-backend systems, and developing enterprise-level projects. I currently work as a Software Engineer at BRT.</p>
              <div className="mt-2 flex flex-col justify-between gap-4 rounded-xl border border-line bg-white px-6 py-5 sm:flex-row sm:items-center">
                <p className="text-[15px]">My coding style reflects my personality.</p>
                <p className="shrink-0 font-serif text-[30px] leading-9 italic">M. Raihan A.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-12`}>
          <div className="flex flex-col gap-6 self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 className={h2small}>Experience &amp; Education</h2>
            <Image src="/team-citiasia.webp" alt="Developers working together at PT Citiasia International" width={501} height={667} className="h-[260px] w-full rounded-xl object-cover lg:h-auto lg:max-w-[320px]" />
          </div>
          <ol className="flex flex-col gap-9 border-l border-line pl-7 lg:col-span-8">
            {timeline.map((t) => (
              <li key={t.role + t.org} className="relative grid gap-2 sm:grid-cols-8 sm:gap-6">
                <span aria-hidden="true" className={`absolute top-1 -left-[33px] size-2.5 rounded-full ring-4 ring-canvas ${t.edu ? "border-2 border-olive-dot bg-white" : "bg-olive-dot"}`} />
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
        </section>

        <section id="skills" className="border-t border-line">
          <div className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-12`}>
            <h2 className={`${h2small} lg:col-span-4`}>Tools I work with</h2>
            <div className="divide-y divide-line border-y border-line lg:col-span-8">
              {Object.entries(skills).map(([name, items]) => (
                <div key={name} className="grid gap-3 py-4 sm:grid-cols-12 sm:items-center">
                  <h3 className="eyebrow text-muted sm:col-span-3">{name}</h3>
                  <div className="sm:col-span-9"><Tags items={items} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-ink text-canvas">
        <div className={`${wrap} pt-16 pb-12 md:pt-24`}>
          <div className="grid items-end gap-8 border-b border-char-line pb-14 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <h2 className="font-serif text-[36px] leading-[42px] text-balance md:text-[68px] md:leading-[72px] md:tracking-[-1.5px]">
                Have something meaningful to <span className="text-char-accent italic">build?</span>
              </h2>
              <p className="max-w-prose text-[17px] leading-7 text-char-muted">I&apos;m always open to thoughtful projects, technical challenges, and opportunities to build useful software.</p>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
              <a href={EMAIL} className="group inline-flex items-center justify-center gap-2 rounded-full bg-canvas px-7 py-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-char-accent">
                Let&apos;s Talk
                <Icon name="right" className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <div className="flex gap-6 text-[13px] font-medium text-char-muted">
                {[["Email", EMAIL], ["GitHub", "https://github.com/RaihanAlfaiz"], ["LinkedIn", "https://www.linkedin.com/in/raihanalfaiz"]].map(([label, href]) => (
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
    </>
  );
}
