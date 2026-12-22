export type Shot = { src: string; w: number; h: number; caption: string };

export type Project = {
  slug: string;
  title: string;
  client: string;
  color: string;
  role?: string;
  when?: string;
  summary: string;
  built: string[];
  tags: string[];
  shots: Shot[];
};

export const projects: Project[] = [
  {
    slug: "smart-village",
    title: "Smart Village Ecosystem",
    client: "PT Citiasia International",
    color: "#4f7a4a",
    role: "Fullstack Developer",
    when: "Aug 2025 — Dec 2025",
    summary: "A web and mobile platform for villages: an admin dashboard, a public web profile, and REST APIs for the marketplace and community modules.",
    built: [
      "Responsive admin dashboard and public web profile",
      "RESTful APIs for the marketplace and community modules",
      "Interactive data visualization for village statistics",
      "Public complaints and community management",
      "CMS for news, announcements, and tourism content",
      "Authentication and role-based access control",
      "Testing, refactoring, and Swagger API documentation",
    ],
    tags: ["Laravel", "REST API", "RBAC", "Swagger"],
    shots: [
      { src: "/village-web.webp", w: 448, h: 281, caption: "Public website for Desa Citimun" },
      { src: "/village-dashboard.webp", w: 389, h: 245, caption: "Admin dashboard with village statistics" },
    ],
  },
  {
    slug: "sister-bkd",
    title: "SISTER-BKD",
    client: "Kemendikti Saintek",
    color: "#2c6470",
    role: "Fullstack Developer",
    when: "Sep 2024 — Jan 2025",
    summary: "A lecturer workload (BKD) dashboard for reporting and data analysis, with filters for PTN-BH, PTN-BLU, and PTS LLDIKTI across regions 1–17.",
    built: [
      "Optimized the BKD dashboard for faster reporting and analysis",
      "Database integration with the backend for accurate, real-time data",
      "Report filters by region (1–17) and lecturer generation",
      "Computer-assisted test module with a question bank and exam sessions",
      "Database migrations across a complex project structure",
    ],
    tags: ["Laravel", "Dashboard", "Data Reporting"],
    shots: [
      { src: "/sister-progress.webp", w: 642, h: 447, caption: "BKD progress dashboard with a map of Indonesia" },
      { src: "/sister-bank.webp", w: 654, h: 458, caption: "Question bank for the computer-assisted test" },
      { src: "/sister-charts.webp", w: 701, h: 526, caption: "Lecturer research charts by accreditation and status" },
      { src: "/sister-sessions.webp", w: 729, h: 546, caption: "Exam session schedule" },
    ],
  },
  {
    slug: "accounting-system",
    title: "Accounting Information System",
    client: "PT Tata Data Global",
    color: "#4d5690",
    role: "Freelance Fullstack Developer",
    when: "Feb 2025 — Jun 2025",
    summary: "General Ledger, Worksheet, Income Statement, and Balance Sheet in one system, with Excel import/export and automated ledger mapping.",
    built: [
      "End-to-end development around the company's own workflow",
      "General Ledger, Worksheet, Income Statement, and Balance Sheet, kept in sync across modules",
      "Excel import and export with automated ledger mapping",
      "Financial statements generated as Excel files",
      "Role-based access control with user-level permissions",
    ],
    tags: ["Excel Import/Export", "RBAC", "Reporting"],
    shots: [
      { src: "/accounting-login.webp", w: 880, h: 618, caption: "Sign-in page" },
      { src: "/accounting.webp", w: 817, h: 372, caption: "Worksheet" },
      { src: "/accounting-balance.webp", w: 826, h: 378, caption: "Balance Sheet with nested accounts" },
    ],
  },
  {
    slug: "sales-management",
    title: "Sales Management System",
    client: "PT WIF Solusi Bersama",
    color: "#3568a0",
    role: "Freelance Fullstack Developer",
    when: "May 2025 — Aug 2026",
    summary: "A sales system for industrial diesel fuel distribution. Quotation, Purchase Order, and Invoice modules share one document workflow with automated reminders.",
    built: [
      "Quotation, Purchase Order, and Invoice modules",
      "Document lifecycle control with automated reminders",
      "Relational database schemas and APIs for customers, transactions, and approvals",
      "Modular Laravel architecture with reusable Blade components",
    ],
    tags: ["Laravel", "Blade", "REST API"],
    shots: [
      { src: "/sales-management.webp", w: 890, h: 411, caption: "Public company website" },
      { src: "/sales-quotation.webp", w: 805, h: 328, caption: "Quotation editor" },
    ],
  },
  {
    slug: "albiker",
    title: "Albiker",
    client: "E-Commerce",
    color: "#4a453e",
    summary: "An online store for motorcycle riding gear, with product pages, a shopping cart, and an admin form for managing products.",
    built: ["Storefront with search and categories", "Shopping cart with promo codes and an order summary", "Admin panel for products, categories, brands, and orders"],
    tags: ["Product Catalog", "Shopping Cart", "Admin Panel"],
    shots: [
      { src: "/albiker.webp", w: 766, h: 367, caption: "Store home page with sign-up" },
      { src: "/albiker-cart.webp", w: 767, h: 365, caption: "Shopping cart" },
      { src: "/albiker-admin.webp", w: 666, h: 320, caption: "Product form in the admin panel" },
    ],
  },
  {
    slug: "audit-mutu-internal",
    title: "Audit Mutu Internal",
    client: "Jakarta Global University",
    color: "#a03a34",
    summary: "An internal quality audit system for the university, from audit plans and observations to approval.",
    built: [
      "Audit plans and a step-by-step observation form",
      "Assessment against education standards, indicators, and sub-indicators",
      "Separate roles for auditor, auditee, quality office (LPM), and approver",
      "Approval by the quality office and the vice rector",
    ],
    tags: ["Audit Workflow", "Approvals", "Role Management"],
    shots: [
      { src: "/audit-home.webp", w: 725, h: 408, caption: "Public landing page" },
      { src: "/audit-observation.webp", w: 844, h: 362, caption: "Observation form with indicators and findings" },
    ],
  },
  {
    slug: "rmc-system",
    title: "RMC System",
    client: "Jakarta Global University",
    color: "#b07a2c",
    summary: "A research grant platform for submitting, reviewing, and verifying internal and external grant proposals.",
    built: [
      "Public site that explains internal and external grants",
      "Proposal submission and review",
      "Two-step verification by the vice rectors",
      "Proposal totals by research category",
      "Announcements for researchers",
    ],
    tags: ["Grant Proposals", "Review Workflow", "Dashboard"],
    shots: [
      { src: "/rmc-home.webp", w: 567, h: 319, caption: "Public landing page" },
      { src: "/rmc-dashboard.webp", w: 611, h: 344, caption: "Admin dashboard with proposals by category" },
      { src: "/rmc-login.webp", w: 604, h: 340, caption: "Sign-in page" },
    ],
  },
  {
    slug: "auditorium-booking",
    title: "Auditorium Booking",
    client: "Jakarta Global University",
    color: "#6557b8",
    summary: "A booking system for the campus auditorium, with rental packages, an event calendar, and payment tracking.",
    built: [
      "Event calendar with month, week, day, and list views",
      "Booking form with rehearsal and event dates",
      "Rental packages and services",
      "Down payment receipts and remaining balance",
    ],
    tags: ["Booking", "Event Calendar", "Payments"],
    shots: [
      { src: "/auditorium-calendar.webp", w: 728, h: 283, caption: "Event calendar" },
      { src: "/auditorium-form.webp", w: 844, h: 383, caption: "Booking form with package and payment details" },
    ],
  },
  {
    slug: "laboratory-coa",
    title: "Laboratory COA System",
    client: "Delta Indonesia Laboratory",
    color: "#5468c4",
    summary: "A laboratory system that covers quotations, purchase orders, and Certificates of Analysis (COA).",
    built: [
      "Quotation builder for sampling and analysis work",
      "Purchase order status for each quotation",
      "Certificates of Analysis, ready to print or download",
      "QR code scanner for looking up a certificate",
      "Dashboard for quotations, customers, and approved certificates",
    ],
    tags: ["Quotation", "QR Code", "Certificates"],
    shots: [
      { src: "/lab-dashboard.webp", w: 480, h: 475, caption: "Laboratory dashboard" },
      { src: "/lab-scan.webp", w: 383, h: 345, caption: "QR code scanner for certificates" },
    ],
  },
  {
    slug: "posyandu",
    title: "Posyandu",
    client: "Community Health",
    color: "#3f8a86",
    summary: "A records system for posyandu, community health posts that monitor the growth and immunization of children.",
    built: [
      "Child weighing and growth records with PDF export",
      "Immunization records",
      "Family, child, midwife, and staff data",
      "Vaccine and vitamin stock",
    ],
    tags: ["Health Records", "PDF Export", "Inventory"],
    shots: [
      { src: "/posyandu-weighing.webp", w: 735, h: 348, caption: "Child weighing records with sample data" },
      { src: "/posyandu-immunization.webp", w: 687, h: 331, caption: "Immunization form" },
    ],
  },
  {
    slug: "himatif",
    title: "HIMATIF Website",
    client: "HIMATIF Jakarta Global University",
    color: "#2c7350",
    summary: "The website of the Informatics Engineering student association, with an admin panel for its content.",
    built: [
      "Organization profile, history, vision, and mission",
      "Department pages, news, photo gallery, and alumni",
      "Admin panel for posts, alumni, and gallery",
    ],
    tags: ["Organization Profile", "News", "Admin Panel"],
    shots: [
      { src: "/himatif-home.webp", w: 257, h: 654, caption: "Home page with history and vision" },
      { src: "/himatif-news.webp", w: 304, h: 628, caption: "Departments and news" },
    ],
  },
];
