export type Shot = { src: string; w: number; h: number; caption: string };

export type Project = {
  slug: string;
  title: string;
  client: string;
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
      { src: "/sister-bkd.webp", w: 717, h: 537, caption: "BKD progress dashboard with a map of Indonesia" },
      { src: "/sister-charts.webp", w: 701, h: 526, caption: "Lecturer research charts by accreditation and status" },
      { src: "/sister-questions.webp", w: 729, h: 546, caption: "Question bank for the computer-assisted test" },
      { src: "/sister-exams.webp", w: 729, h: 546, caption: "Exam session schedule" },
    ],
  },
  {
    slug: "accounting-system",
    title: "Accounting Information System",
    client: "PT Tata Data Global",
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
      { src: "/accounting.webp", w: 817, h: 372, caption: "Worksheet" },
      { src: "/accounting-balance.webp", w: 826, h: 378, caption: "Balance Sheet with nested accounts" },
      { src: "/accounting-login.webp", w: 880, h: 618, caption: "Sign-in page" },
    ],
  },
  {
    slug: "sales-management",
    title: "Sales Management System",
    client: "PT WIF Solusi Bersama",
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
    summary: "An online store for motorcycle riding gear, with product pages, a shopping cart, and an admin form for managing products.",
    built: ["Storefront with search and categories", "Shopping cart with promo codes and an order summary", "Admin panel for products, categories, brands, and orders"],
    tags: ["Product Catalog", "Shopping Cart", "Admin Panel"],
    shots: [
      { src: "/albiker.webp", w: 766, h: 367, caption: "Store home page with sign-up" },
      { src: "/albiker-cart.webp", w: 767, h: 365, caption: "Shopping cart" },
      { src: "/albiker-admin.webp", w: 666, h: 320, caption: "Product form in the admin panel" },
    ],
  },
];
