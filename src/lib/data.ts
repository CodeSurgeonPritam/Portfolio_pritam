/**
 * Single source of truth for portfolio content — built from Pritam's resume.
 * Edit here; every section reads from these typed structures.
 */

export const profile = {
  name: "Pritam Kumar",
  firstName: "Pritam",
  lastName: "Kumar",
  role: "Full Stack Developer",
  location: "India · Remote",
  tagline:
    "Full Stack Developer with 1+ year of US-startup experience in React, TypeScript, Node.js and Shopify — shipping 5+ production products used by 5,000+ users.",
  intro:
    "I build fast, reliable web products end-to-end — from reusable component systems and auth to Shopify-integrated dashboards and customer portals. Currently crafting production tooling that real teams and thousands of users rely on every day.",
  email: "pritamskumar4@gmail.com",
  phone: "+91-7079883979",
  resumeUrl: "/Pritam_Kumar_Resume.pdf",
  initials: "PK",
  /** Drop a square photo at public/profile.jpg and set this to "/profile.jpg". Empty → monogram. */
  photo: "/image.png",
} as const;

export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 5000, suffix: "+", label: "Active users served" },
  { value: 15, suffix: "+", label: "Reusable UI components" },
  { value: 10, suffix: "+", label: "Subscription workflows" },
  { value: 5, suffix: "+", label: "Production products" },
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
  /** Google Play listing — shown as a separate badge on the card. */
  playStore?: string;
  /** Brand colour for the card's glow and status dot. */
  tint?: string;
  /** Short chips shown above the name on the project card. */
  tags?: string[];
  /** Drop real screenshots here — desktop (~16:10) and mobile (~9:19.5) crops.
   *  Left unset, the project card shows a wireframe skeleton in their place. */
  images?: { desktop?: string; mobile?: string };
};

export const projects: Project[] = [
  {
    name: "Pavati",
    meta: "Billing, stock & udhar app for Indian shops · Web + Android",
    status: "Live",
    summary:
      "Bills, stock and udhar for medical, kirana, agri, auto, sweets and cloth shops — works without internet, in English and हिंदी.",
    highlights: [
      "GST or plain bills in seconds, with stock and udhar tracked in the same flow.",
      "Offline-first, so the counter keeps billing when the internet drops.",
      "Udhar reminders and bills shared over WhatsApp, in English and Hindi.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Prisma", "Tailwind CSS"],
    href: "https://pavati.app/",
    tags: ["SaaS", "Web + Android"],
    tint: "#f2c230",
    images: {
      desktop: "/projectAssets/pavatiDesktop.jpg",
      mobile: "/projectAssets/pavatiMobile.jpg",
    },
  },
  {
    name: "Kutira",
    meta: "Shared-living app for flatmates · Web + Android",
    status: "Live",
    summary:
      "Split rent, settle bills on UPI, rotate chores and share a pantry list — one app that runs the whole flatshare.",
    highlights: [
      "One household ledger with equal, percentage or custom splits and recurring rent.",
      "One-tap UPI settle-up, chore rotations and a workload view across the flat.",
      "Live shared shopping list, house rules, polls and a Find Roomie board.",
    ],
    stack: ["Next.js", "React Native", "TypeScript", "Node.js", "MongoDB"],
    href: "https://www.kutira.app/",
    tags: ["Consumer", "Web + Android"],
    tint: "#a3e635",
    playStore: "https://play.google.com/store/apps/details?id=com.pritam143.nestmate",
    images: {
      desktop: "/projectAssets/kutiraDesktop.jpg",
      mobile: "/projectAssets/kutiraMobile.jpg",
    },
  },
  {
    name: "LakshyaPath",
    meta: "Exam prep & mock tests · Web + Android",
    status: "Live",
    summary:
      "Mock tests, previous papers, notes and study groups for Indian competitive exams — joining up what you read, the test you sit and the mistakes you repeat.",
    highlights: [
      "Full mocks in the real exam pattern, plus subject, topic and previous-year papers.",
      "Study groups with a shared day-wise plan, daily tests and a group leaderboard.",
      "Tracks weak chapters from your answers, in English and Hindi.",
    ],
    stack: ["Next.js", "TypeScript", "Android"],
    href: "https://www.lakshyapath.com/",
    tags: ["EdTech", "Web + Android"],
    tint: "#f5a524",
    playStore: "https://play.google.com/store/apps/details?id=com.lakshyapath.app",
    images: {
      desktop: "/projectAssets/lakshyapathDesktop.jpg",
      mobile: "/projectAssets/lakshyapathMobile.jpg",
    },
  },
  /* Hidden for now — restore by moving entries back above.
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
  */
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
  degree: "B.Tech · Computer Science (AI & ML)",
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

export const navLinks: { label: string; href: string }[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
