/**
 * Single source of truth for portfolio content — built from Pritam's resume.
 * Edit here; every section reads from these typed structures.
 */

import {
  Layers,
  Smartphone,
  Blocks,
  KeyRound,
  ShoppingBag,
  Code2,
  Braces,
  Boxes,
  Database,
  Cloud,
  Lock,
  Palette,
  GitBranch,
} from "lucide-react";

export const profile = {
  name: "Pritam Kumar",
  firstName: "Pritam",
  lastName: "Kumar",
  role: "Full Stack Developer",
  location: "India · Remote",
  tagline:
    "Full Stack Developer with 1+ year of US-startup experience in React, TypeScript, Node.js and Shopify — shipping production tools for 1,000+ users.",
  intro:
    "I build fast, reliable web products end-to-end — from reusable component systems and auth to Shopify-integrated dashboards and customer portals. Currently crafting production tooling that real teams and thousands of users rely on every day.",
  email: "pritamskumar4@gmail.com",
  phone: "+91-7079883979",
  resumeUrl: "/Pritam_Kumar_Resume.pdf",
  initials: "PK",
  /** Drop a square photo at public/profile.jpg and set this to "/profile.jpg". Empty → monogram. */
  photo: "/image.png",
} as const;

// `display`, when set, overrides the counted-up value entirely (e.g. "∞" —
// not a real number, so nothing to animate).
export const stats: {
  value: number;
  suffix: string;
  label: string;
  display?: string;
}[] = [
  { value: 2, suffix: "+", label: "Products shipped" },
  { value: 1000, suffix: "+", label: "Real users reached" },
  { value: 7, suffix: "+", label: "Technologies in production" },
  { value: 0, suffix: "", label: "Ideas turned into products", display: "∞" },
];

export interface SkillSubGroup {
  label: string;
  skills: string[];
}

export interface SkillGroup {
  title: string;
  subGroups: SkillSubGroup[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    subGroups: [
      {
        label: "Core",
        skills: [
          "TypeScript",
          "JavaScript (ES6+)",
          "Python",
          "SQL",
        ],
      },
    ],
  },

  {
    title: "Frontend Engineering",
    subGroups: [
      {
        label: "Frameworks",
        skills: [
          "React.js",
          "Next.js",
          "React Router",
        ],
      },
      {
        label: "UI Development",
        skills: [
          "Tailwind CSS",
          "Responsive Design",
          "Accessibility (a11y)",
          "Component Architecture",
        ],
      },
      {
        label: "Client State",
        skills: [
          "Redux Toolkit",
          "Zustand",
          "Context API",
        ],
      },
      {
        label: "Server State",
        skills: [
          "TanStack Query",
          "Query Client",
          "Caching",
          "Query Invalidation",
          "Data Fetching",
        ],
      },
      {
        label: "Forms & Validation",
        skills: [
          "React Hook Form",
          "Zod",
        ],
      },
      {
        label: "Networking",
        skills: [
          "Axios",
        ],
      },
      {
        label: "Performance",
        skills: [
          "Code Splitting",
          "Lazy Loading",
          "Performance Optimization",
        ],
      },
    ],
  },

  {
    title: "Backend Engineering",
    subGroups: [
      {
        label: "Runtime",
        skills: [
          "Node.js",
          "Express.js",
          "FastAPI",
        ],
      },
      {
        label: "API Development",
        skills: [
          "REST APIs",
          "API Design",
          "Swagger/OpenAPI",
          "Webhook Integration",
          "Third-party API Integration",
        ],
      },
      {
        label: "Authentication",
        skills: [
          "Google OAuth 2.0",
          "JWT Authentication",
          "Role-Based Access Control (RBAC)",
          "Session Management",
        ],
      },
      {
        label: "Server Engineering",
        skills: [
          "Middleware",
          "Request Validation",
          "Error Handling",
        ],
      },
    ],
  },

  {
    title: "Database",
    subGroups: [
      {
        label: "NoSQL",
        skills: [
          "MongoDB",
          "Data Modeling",
          "Aggregation Pipelines",
        ],
      },
      {
        label: "Relational",
        skills: [
          "SQL",
          "Joins",
          "Indexing",
        ],
      },
      {
        label: "Optimization",
        skills: [
          "Query Optimization",
          "Schema Design",
        ],
      },
    ],
  },

  {
    title: "E-commerce & SaaS",
    subGroups: [
      {
        label: "Shopify",
        skills: [
          "Admin API",
          "Customer API",
          "Webhooks",
        ],
      },
      {
        label: "Business Workflows",
        skills: [
          "Subscription Management",
          "Order Management",
          "Customer Portal",
          "Payment Workflows",
        ],
      },
      {
        label: "Integrations",
        skills: [
          "REST Integrations",
          "Third-party APIs",
        ],
      },
    ],
  },

  {
    title: "Mobile Development",
    subGroups: [
      {
        label: "Cross-platform",
        skills: [
          "React Native",
          "Expo",
          "Cross-platform Development",
          "Native Device APIs",
        ],
      },
    ],
  },

  {
    title: "Cloud & DevOps",
    subGroups: [
      {
        label: "Deployment",
        skills: [
          "Vercel",
          "DigitalOcean",
        ],
      },
      {
        label: "CI/CD",
        skills: [
          "GitHub Actions",
          "Deployment Pipelines",
        ],
      },
      {
        label: "Version Control",
        skills: [
          "Git",
          "GitHub",
        ],
      },
      {
        label: "Package Management",
        skills: [
          "npm",
          "pnpm",
        ],
      },
    ],
  },

  {
    title: "Developer Tools",
    subGroups: [
      {
        label: "Development",
        skills: [
          "Vite",
          "Postman",
          "Figma",
        ],
      },
      {
        label: "Testing",
        skills: [
          "Jest",
          "Debugging",
        ],
      },
      {
        label: "Code Quality",
        skills: [
          "ESLint",
          "Prettier",
        ],
      },
    ],
  },

  {
    title: "Real-time Systems",
    subGroups: [
      {
        label: "Messaging",
        skills: [
          "Socket.IO",
          "Redis",
          "BullMQ",
        ],
      },
      {
        label: "Processing",
        skills: [
          "Background Jobs",
          "Queue Management",
        ],
      },
    ],
  },

  {
    title: "AI Engineering",
    subGroups: [
      {
        label: "LLMs",
        skills: [
          "OpenAI API",
          "LLM Integration",
        ],
      },
      {
        label: "AI Development",
        skills: [
          "Prompt Engineering",
          "AI Workflow Automation",
        ],
      },
      {
        label: "AI Productivity",
        skills: [
          "GitHub Copilot",
          "Cursor AI",
        ],
      },
    ],
  },

  {
    title: "Engineering Practices",
    subGroups: [
      {
        label: "Architecture",
        skills: [
          "Clean Architecture",
          "Feature-Based Architecture",
          "Component-Driven Development",
          "Reusable Component Design",
          "Scalable Frontend Architecture",
        ],
      },
      {
        label: "Performance",
        skills: [
          "Performance Optimization",
          "Code Splitting",
          "Lazy Loading",
        ],
      },
      {
        label: "Quality",
        skills: [
          "Code Reviews",
          "Technical Documentation",
          "Debugging",
        ],
      },
      {
        label: "Collaboration",
        skills: [
          "Git Workflow",
          "Agile Development",
          "Sprint Planning",
        ],
      },
    ],
  },
];

export type Project = {
  name: string;
  meta: string;
  status: "Live" | "In Progress";
  summary: string;
  highlights: string[];
  stack: string[];
  href?: string;
  /** Drop real screenshots here — desktop (~16:10) and mobile (~9:19.5) crops.
   *  Left unset, the project card shows a wireframe skeleton in their place. */
  images?: { desktop?: string; mobile?: string };
};

/** Builds the /projects/[slug] URL segment from a project's name. */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const projects: Project[] = [
  {
    name: "FullCircle Customer Experience Dashboard",
    meta: "Agent-facing enterprise dashboard",
    status: "Live",
    summary:
      "Agent-facing dashboard for managing users, orders and Shopify tickets — serving 1,000+ users across multi-panel enterprise workflows.",
    highlights: [
      "Built the agent dashboard for users, orders and Shopify support tickets at 1,000+ user scale.",
      "Developed 15+ reusable UI components and optimized state for multi-panel workflows.",
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "DigitalOcean"],
  },
  {
    name: "Customer Self-Service Portal",
    meta: "Subscription self-service for 1,000+ customers",
    status: "Live",
    summary:
      "Full-featured self-service portal letting 1,000+ customers independently manage subscriptions across addresses, payment methods and delivery frequencies.",
    highlights: [
      "Shipped 10+ subscription workflows — reactivate, skip, reschedule, swap, edit qty, consolidate, cancel.",
      "Built a real-time order-tracking dashboard: history, processing status and dues across concurrent orders.",
      "Integrated Shopify subscription & order APIs to sync live next-order dates, billing and product data.",
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Google OAuth"],
  },
  {
    name: "Nestmate",
    meta: "Roommate & rental platform · Web + Mobile",
    status: "Live",
    summary:
      "Full-stack roommate and rental platform across web and mobile, helping users discover compatible flatmates and shared accommodations.",
    highlights: [
      "Built across mobile apps and web to match flatmates and shared homes.",
      "Implemented secure auth and role-based access control for multiple user types.",
    ],
    stack: ["React", "React Native", "TypeScript", "Node.js", "MongoDB", "REST APIs"],
    href: "https://nestmate-web.vercel.app/",
  },
  {
    name: "Pavti",
    meta: "GST billing & inventory SaaS for Indian MSMEs",
    status: "Live",
    summary:
      "AI-powered business management platform for Indian MSMEs — GST-compliant billing, inventory tracking, customer management and business analytics in one app.",
    highlights: [
      "Built GST-compliant invoicing, quotations and inventory/stock management into one workflow.",
      "Shipped an offline-first architecture with cloud sync, plus barcode and thermal printer support.",
      "Supported multi-business, multi-user access with role-based permissions and an analytics dashboard.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Prisma", "Tailwind CSS"],
    href: "https://pavati-frontend.vercel.app/",
    images: {
      desktop: "/projectAssets/pavtiDesktop.png",
      mobile: "/projectAssets/pavtiMobile.png",
    },
  },
  {
    name: "Orbit",
    meta: "AI-powered team collaboration workspace",
    status: "Live",
    summary:
      "Collaborative workspace unifying project management, task tracking, real-time communication and file sharing to cut context-switching between tools.",
    highlights: [
      "Built Kanban task boards with real-time collaboration over WebSockets (Socket.io).",
      "Shipped team chat, an activity timeline and a notification center alongside project analytics.",
      "Implemented role-based permissions across workspaces, projects and teams.",
    ],
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Socket.io", "Tailwind CSS"],
    href: "https://orbit-chi-pearl.vercel.app/",
    images: {
      desktop: "/projectAssets/orbitDesktop.png",
      mobile: "/projectAssets/orbitMobile.png",
    },
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "FullCircle Technologies Inc.",
    location: "San Francisco, CA · Remote",
    period: "Nov 2024 — Apr 2026",
    bullets: [
      "Engineered a reusable React + TypeScript component library (dashboards, modals, panels) adopted across 2 production products, significantly reducing UI development time.",
      "Architected Google OAuth 2.0 + RBAC authentication for controlled multi-user access across internal workflows.",
      "Built Shopify-integrated support tools for user, order and ticket management — impacting 1,000+ active users.",
      "Integrated REST APIs for real-time customer, order and subscription data in production dashboards.",
      "Delivered full-stack features end-to-end following clean-code standards, Git workflows and agile sprints.",
    ],
  },
];

export const education = {
  degree: "B.Tech — Computer Science (AI & ML)",
  school: "Lakshmi Narain College of Technology, Bhopal",
  period: "Oct 2022 — Jun 2025",
  score: "CGPA 7.77 / 10",
};

export type Social = {
  label: string;
  href: string;
  handle: string;
};

export const socials: Social[] = [
  {
    label: "GitHub",
    href: "https://github.com/CodeSurgeonPritam/",
    handle: "@CodeSurgeonPritam",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pritammkumar/",
    handle: "@pritammkumar",
  },
  { label: "Email", href: "mailto:pritamskumar4@gmail.com", handle: "pritamskumar4@gmail.com" },
];

// `highlights` are concrete, grounded capability bullets (not historical
// totals — those already live in `stats`, shown once, in aggregate, on the
// Services page's proof strip) — shown under each card on both the homepage
// Services section and the standalone /services page, from this one source
// so the two never drift apart.

// The first Services bento slot auto-paginates between these — same card, rotating content.
export const heroVariants = [
  {
    Icon: Layers,
    title: "Full-Stack Web Apps",
    body: "End-to-end React & Next.js front-ends with Node/Express APIs, databases and clean, typed code — shipped to production.",
    highlights: [
      "React, Next.js & TypeScript front-ends",
      "Node.js/Express APIs, MongoDB & SQL",
      "Auth, RBAC & production deployment",
    ],
  },
  {
    Icon: Smartphone,
    title: "iOS & Android Apps",
    body: "React Native & Expo apps like Nestmate, sharing the same product logic and design system as the web across iOS and Android.",
    highlights: [
      "React Native & Expo, cross-platform",
      "Shared logic & design system with web",
      "Native device APIs where needed",
    ],
  },
] as const;

// image: "" → show a grayscale placeholder (drop a real screenshot to fill it).
// Cards WITH an `image` key render wide (media + text); others are text-only.
export const services = [
  {
    Icon: Blocks,
    title: "Reusable UI Systems",
    body: "Component libraries and design-system-driven interfaces adopted across products to speed up delivery.",
    highlights: [
      "Dashboards, modals & panel components",
      "Accessible & responsive by default",
      "One system, reused across products",
    ],
  },
  {
    Icon: KeyRound,
    title: "Auth & Integrations",
    body: "Google OAuth 2.0, RBAC, JWT sessions and third-party REST API integrations wired up securely end-to-end.",
    highlights: [
      "Google OAuth 2.0 & JWT sessions",
      "Role-based access control (RBAC)",
      "Secure third-party REST integrations",
    ],
  },
  {
    Icon: ShoppingBag,
    title: "Shopify Apps & Subscriptions",
    body: "Subscription self-service portals, order & ticket tooling and Shopify API integrations that scale to thousands of users.",
    image: "",
    highlights: [
      "Shopify Admin, Customer & Webhook APIs",
      "Subscription & order management flows",
      "Real-time order tracking & billing sync",
    ],
  },
] as const;

export const tagsA = [
  { Icon: Code2, label: "React" },
  { Icon: Braces, label: "TypeScript" },
  { Icon: Boxes, label: "Next.js" },
  { Icon: Database, label: "Node.js" },
  { Icon: ShoppingBag, label: "Shopify API" },
  { Icon: Layers, label: "Redux Toolkit" },
];
export const tagsB = [
  { Icon: Database, label: "MongoDB" },
  { Icon: Code2, label: "Express.js" },
  { Icon: Palette, label: "Tailwind CSS" },
  { Icon: Lock, label: "Google OAuth" },
  { Icon: Cloud, label: "REST APIs" },
  { Icon: GitBranch, label: "CI/CD" },
];

/** Real rates. Update here whenever they change. */
export const PRICING: { monthly: number | null; perProject: number | null } = {
  monthly: 3000,
  perProject: 1500,
};

export type PricingMode = "monthly" | "project";

export const INCLUDED: Record<PricingMode, string[]> = {
  monthly: [
    "Full-stack build (UI + API + database)",
    "Regular progress updates",
    "Clean, typed code you fully own",
    "Pause or cancel anytime",
  ],
  project: [
    "Full-stack build (UI + API + database)",
    "Fixed scope & timeline",
    "Clean, typed code you fully own",
    "Post-launch support window",
  ],
};

export const navLinks: { label: string; href: string }[] = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];
