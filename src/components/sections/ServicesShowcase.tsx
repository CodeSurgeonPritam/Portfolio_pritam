"use client";

import Image from "next/image";
import {
  CircleDot,
  ArrowUpRight,
  Search,
  Code2,
  Rocket,
  Layers,
  Smartphone,
  LayoutTemplate,
  Server,
  Webhook,
  Users,
  Gauge,
  TrendingUp,
  Blocks,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Counter from "@/components/ui/Counter";
import CheckList from "@/components/ui/CheckList";
import SpotlightButton from "@/components/ui/SpotlightButton";
import MagneticButton from "@/components/ui/MagneticButton";
import { Tag } from "@/components/sections/Services";
import { stats, tagsA, tagsB } from "@/lib/data";

// The two core deliverable types. Longer, page-specific copy than the
// homepage teaser's heroVariants — this page is the full pitch, not a
// glance, so it gets the fuller checklist rather than 3 short bullets.
const BUILD_ITEMS = [
  {
    Icon: Layers,
    title: "Full-Stack Web Apps",
    // real shipped work, not a placeholder graphic
    image: "/projectAssets/pavtiDesktop.png",
    body: "Complete web products built from the interface to the database — designed to be fast, maintainable, and ready for real users.",
    highlights: [
      "React, Next.js & TypeScript",
      "Node.js, Express & REST APIs",
      "MongoDB & SQL databases",
      "Authentication & authorization",
      "Responsive, accessible UI",
      "Deployment & CI/CD",
    ],
  },
  {
    Icon: Smartphone,
    title: "Mobile Apps",
    image: "/projectAssets/pavtiMobile.png",
    body: "Cross-platform mobile experiences built with React Native and Expo, with the same product thinking and design consistency across platforms.",
    highlights: [
      "React Native & Expo",
      "iOS & Android",
      "Shared logic & components",
      "API & authentication integration",
      "Native device capabilities",
      "Production-ready builds",
    ],
  },
];

// The supporting problems those products are made of — reorganized around
// what gets solved, not what technology powers it.
const SOLVE_ITEMS = [
  {
    Icon: LayoutTemplate,
    title: "Product Interfaces",
    body: "Interfaces that don't just look good — they make complex products easier to understand and use.",
    highlights: [
      "Dashboards & admin panels",
      "Customer portals",
      "Reusable UI systems",
      "Responsive layouts",
      "Accessible interactions",
      "Animations & micro-interactions",
    ],
  },
  {
    Icon: Server,
    title: "Backend & APIs",
    body: "The systems behind the interface — structured to handle users, data, permissions and business logic reliably.",
    highlights: [
      "Node.js & Express",
      "REST API architecture",
      "MongoDB & SQL",
      "JWT & OAuth",
      "RBAC & permissions",
      "Validation & error handling",
    ],
  },
  {
    Icon: Webhook,
    title: "Integrations & Workflows",
    body: "Connecting your product to the tools and services your business already depends on.",
    highlights: [
      "Shopify APIs",
      "Payment workflows",
      "Google OAuth",
      "Webhooks",
      "Third-party APIs",
      "Data synchronization",
    ],
  },
  {
    Icon: Users,
    title: "SaaS & Customer Portals",
    body: "Self-service experiences that make subscriptions, orders, accounts and support easier for both customers and teams.",
    highlights: [
      "Subscription management",
      "Order & billing flows",
      "Customer self-service",
      "Support portals",
      "Account management",
      "Real-time updates",
    ],
  },
];

// Page-specific process framing — same 3-beat shape as Approach.tsx/
// ContactExtras.tsx, worded here for a reader deciding whether to hire.
const PROCESS_STEPS = [
  {
    Icon: Search,
    title: "Understand & simplify",
    body: "I start with the users, goals, existing product and constraints — then turn the complexity into a clear plan for what actually needs to be built.",
  },
  {
    Icon: Code2,
    title: "Build the whole system",
    body: "I connect the pieces end-to-end — polished interfaces, reusable components, APIs, authentication, databases and integrations — so everything works as one product.",
  },
  {
    Icon: Rocket,
    title: "Ship, learn & improve",
    body: "I put the product in the hands of real users, observe what happens, and keep improving the parts that create the most impact.",
  },
];

const STANDARDS = [
  {
    Icon: Gauge,
    title: "Performance",
    body: "Fast interfaces, efficient data fetching, and thoughtful client-side architecture.",
  },
  {
    Icon: TrendingUp,
    title: "Scalability",
    body: "Clean foundations that can evolve as the product and user base grow.",
  },
  {
    Icon: Blocks,
    title: "Consistency",
    body: "Reusable components and patterns that keep the product experience unified.",
  },
  {
    Icon: ShieldCheck,
    title: "Reliability",
    body: "Validation, error handling, authentication, monitoring and deployment practices built into the workflow.",
  },
];

/** Flagship card — image/graphic block beside the copy, for the two core offerings. */
function MediaServiceCard({
  Icon,
  title,
  body,
  highlights,
  image,
}: {
  Icon: LucideIcon;
  title: string;
  body: string;
  highlights: readonly string[];
  image?: string;
}) {
  return (
    <div
      data-reveal
      className="glass group relative flex flex-col gap-6 overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 sm:flex-row sm:items-stretch md:p-7"
    >
      <div
        className={`relative flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl ring-1 ring-white/10 sm:aspect-auto sm:w-[42%] ${
          image ? "bg-[#0c0c0c]" : "bg-gradient-to-br from-[#ededed] to-[#b4b4b4]"
        }`}
      >
        {image ? (
          <Image
            src={image}
            alt={`${title} — shipped work`}
            fill
            sizes="(max-width: 640px) 90vw, 300px"
            className="object-cover object-left-top grayscale transition duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : (
          <Icon
            size={56}
            strokeWidth={1.25}
            className="text-[#15130f]/25 transition-transform duration-500 ease-out group-hover:scale-110"
          />
        )}
        {/* decorative gallery dots — echoes the multi-shot product photography
            treatment on the reference; purely atmospheric, no carousel here */}
        <span aria-hidden className="absolute left-3 top-3 flex flex-col gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              image ? "bg-white/40" : "bg-[#15130f]/25"
            }`}
          />
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              image ? "bg-white" : "bg-[#15130f]/70"
            }`}
          />
        </span>
      </div>
      <div className="relative min-w-0 flex-1">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-white/[0.02] text-fg">
          <Icon size={20} strokeWidth={1.5} />
        </span>
        <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-fg md:text-2xl">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
        <CheckList items={highlights} />
      </div>
    </div>
  );
}

/** Standard card — text only, no imagery. Used for the supporting capabilities. */
function ServiceCard({
  Icon,
  title,
  body,
  highlights,
}: {
  Icon: LucideIcon;
  title: string;
  body: string;
  highlights: readonly string[];
}) {
  return (
    <div
      data-reveal
      className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 md:p-8"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-white/[0.02] text-fg">
        <Icon size={20} strokeWidth={1.5} />
      </span>
      <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight text-fg md:text-2xl">
        {title}
      </h3>
      <p className="relative mt-2.5 max-w-md text-sm leading-relaxed text-muted">{body}</p>
      <div className="relative">
        <CheckList items={highlights} />
      </div>
    </div>
  );
}

// Bento column-spans (out of 5) for "What I can solve" — wide/narrow pairs
// per row instead of a uniform grid, matching the reference's asymmetric
// layout. Literal class strings, not built dynamically — Tailwind's
// build-time scanner can't see classes assembled via template interpolation.
const SOLVE_SPANS = ["lg:col-span-2", "lg:col-span-3", "lg:col-span-3", "lg:col-span-2"] as const;

export default function ServicesShowcase() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative mx-auto max-w-6xl px-6 pb-32 pt-32 md:px-10 md:pb-44 md:pt-44"
    >
      {/* header — centered, matching every other section's top header
          (About/Skills/Experience/Comparison/Pricing/Contact) */}
      <div className="relative text-center">
        {/* a dark arc with a thin lit rim and one slow diagonal streak —
            deliberately dim; a bright fill here washes out the headline */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-9rem] h-[34rem] w-[34rem] max-w-[80vw] -translate-x-1/2 overflow-hidden rounded-full border-t border-white/[0.07]"
        >
          <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,rgba(255,255,255,0.035),transparent_65%)]" />
          <div className="absolute -inset-[20%] blur-2xl [background:conic-gradient(from_210deg_at_60%_40%,transparent_0deg,rgba(255,255,255,0.10)_40deg,rgba(255,255,255,0.02)_90deg,transparent_150deg)] motion-safe:animate-[silkDrift_26s_ease-in-out_infinite]" />
        </div>
        <span
          data-reveal
          className="relative inline-flex items-center gap-2 rounded-full border border-line bg-surface/50 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted"
        >
          <CircleDot size={13} className="text-accent" />
          <span className="shimmer-text">Services</span>
        </span>
        <h1
          data-reveal
          className="relative mx-auto mt-6 max-w-2xl font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl md:text-6xl"
        >
          Everything I <em className="serif-italic">build</em>
        </h1>
        <p
          data-reveal
          className="relative mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg"
        >
          I turn ideas, problems and workflows into production-ready digital
          products — from the first interface to the backend systems that
          make everything work.
        </p>
      </div>

      {/* metrics — real numbers, no card chrome, just quiet confidence */}
      <div
        data-reveal
        className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-line py-10 sm:grid-cols-4 md:mt-20"
      >
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
              {s.display ?? <Counter value={s.value} suffix={s.suffix} />}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase leading-snug tracking-[0.15em] text-muted sm:text-[11px]">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* what I build — the two core offerings */}
      <div className="mt-24 md:mt-32">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/70">
          What I build
        </p>
        <h2 className="mt-3 max-w-md font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          Two ways to bring a product to life
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {BUILD_ITEMS.map((item) => (
            <MediaServiceCard key={item.title} {...item} />
          ))}
        </div>
      </div>

      {/* what I can solve — the systems underneath, asymmetric bento */}
      <div className="mt-24 md:mt-32">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/70">
          What I can solve
        </p>
        <h2 className="mt-3 max-w-md font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          The systems that make a product actually work
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SOLVE_ITEMS.map((item, i) => (
            <div key={item.title} className={SOLVE_SPANS[i]}>
              <ServiceCard {...item} />
            </div>
          ))}
        </div>
      </div>

      {/* process — sets expectations, lowers the risk of hiring someone new */}
      <div className="mt-24 md:mt-32">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/70">
          Process
        </p>
        <h2 className="mt-3 max-w-lg font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          From idea to <em className="serif-italic">production</em>
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted md:text-base">
          I don&apos;t just build features. I take ownership of the journey
          from understanding the problem to shipping something people can
          actually use.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {PROCESS_STEPS.map(({ Icon, title, body }, i) => (
            <div
              key={title}
              data-reveal
              className="glass relative overflow-hidden rounded-2xl p-6"
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-lg tabular-nums text-fg/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon size={18} className="text-accent" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold tracking-tight text-fg">
                {title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* built for production — quiet, card-free, a deliberate break from
          the glass-card rhythm above */}
      <div data-reveal className="mt-24 md:mt-32">
        <h2 className="max-w-lg font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          Built for production
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted md:text-base">
          Good software isn&apos;t just about making something work. It&apos;s
          about making it <span className="text-fg">fast, maintainable,
          scalable and reliable</span> when real users start depending on it.
        </p>
        <div className="mt-10 grid gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map(({ Icon, title, body }) => (
            <div key={title}>
              <Icon size={18} className="text-accent" />
              <p className="mt-3 font-display text-base font-semibold tracking-tight text-fg">
                {title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* tools & tech — same scrolling tag-row treatment as the homepage
          Services section, reacting to hover the same way */}
      <div data-reveal className="mt-24 md:mt-32">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/70">
          Tools &amp; tech
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          The stack behind the work
        </h2>
        <div className="mt-8 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max gap-3 animate-[marquee_40s_linear_infinite]">
            {[...tagsA, ...tagsA, ...tagsA].map((t, i) => (
              <Tag key={i} Icon={t.Icon} label={t.label} />
            ))}
          </div>
          <div className="flex w-max gap-3 animate-[marquee_48s_linear_infinite_reverse]">
            {[...tagsB, ...tagsB, ...tagsB].map((t, i) => (
              <Tag key={i} Icon={t.Icon} label={t.label} />
            ))}
          </div>
        </div>
      </div>

      {/* closing CTA — matches Comparison.tsx's bottom-band pattern */}
      <div data-reveal className="relative mt-24 pt-10 md:mt-32">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/20 via-white/[0.06] to-transparent"
        />
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              Let&apos;s build something useful
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted md:text-base">
              Have an idea, an existing product that needs improvement, or a
              workflow that could work better? Let&apos;s talk about what
              you&apos;re trying to build.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <MagneticButton
              href="/pricing"
              className="rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-fg"
            >
              See pricing
              <ArrowUpRight size={15} />
            </MagneticButton>
            <SpotlightButton
              href="/contact"
              className="rounded-full bg-[#0e0e0e] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-fg shadow-[0_0_30px_-8px_rgba(255,255,255,0.35)] ring-1 ring-white/10 transition duration-300 hover:ring-white/25"
            >
              <ArrowUpRight size={15} />
              Get in touch
            </SpotlightButton>
          </div>
        </div>
      </div>
    </section>
  );
}
