"use client";

import Link from "next/link";
import { Search, Code2, Rocket, FileText, ArrowUpRight, Wallet } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { profile } from "@/lib/data";

// Same real process copy as the homepage's "How I work" section (Approach.tsx).
const STEPS = [
  {
    Icon: Search,
    title: "Discover the problem",
    body: "I dig into the users, the goals and the constraints — then scope the smallest thing that ships real value.",
  },
  {
    Icon: Code2,
    title: "Build it end-to-end",
    body: "Clean, typed, reusable code across UI, APIs, auth and data — with tight feedback loops the whole way through.",
  },
  {
    Icon: Rocket,
    title: "Ship & iterate",
    body: "Deploy to production, measure how real people use it, and iterate fast on what actually moves the needle.",
  },
];

// A few real entries pulled from the homepage FAQ (Faq.tsx) — the rest live at /#faq.
const FAQ_EXCERPT = [
  {
    q: "Are you available for work?",
    a: "Yes — I'm open to full-stack roles and freelance product work. Email is the fastest way to reach me.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on scope — a focused feature can ship in days, a full product in a few weeks. I scope it upfront and keep you updated the whole way through.",
  },
  {
    q: "What's your typical process?",
    a: "Discover the problem and scope the smallest valuable slice, build it with clean, typed code and tight feedback loops, then ship to production and iterate on real usage.",
  },
];

export default function ContactExtras() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="mx-auto max-w-5xl px-6 pb-28 md:px-10 md:pb-40">
      {/* What happens next */}
      <div data-reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/70">
          What happens next
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          From a first email to a shipped product
        </h2>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {STEPS.map(({ Icon, title, body }, i) => (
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

      {/* Common questions excerpt */}
      <div className="mt-16 flex items-end justify-between gap-4">
        <div data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/70">
            Before you write
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Common questions
          </h2>
        </div>
        <Link
          href="/#faq"
          scroll={false}
          data-reveal
          className="hidden shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-accent sm:inline-flex"
        >
          See all FAQs
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="mt-8 space-y-4">
        {FAQ_EXCERPT.map((f) => (
          <div key={f.q} data-reveal className="glass rounded-2xl p-6">
            <p className="font-display text-base font-medium tracking-tight text-fg">
              {f.q}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
          </div>
        ))}
      </div>
      <Link
        href="/#faq"
        scroll={false}
        data-reveal
        className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-accent sm:hidden"
      >
        See all FAQs
        <ArrowUpRight size={14} />
      </Link>

      {/* More ways to connect */}
      <div className="mt-16 grid gap-4 sm:grid-cols-2">
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          className="group glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-accent/40"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <FileText size={18} />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Prefer a document?
            </span>
            <span className="block text-fg transition-colors group-hover:text-accent">
              Download my résumé
            </span>
          </span>
        </a>
        <Link
          href="/#pricing"
          scroll={false}
          data-reveal
          className="group glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-accent/40"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <Wallet size={18} />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Prefer to talk numbers?
            </span>
            <span className="block text-fg transition-colors group-hover:text-accent">
              See rates &amp; what&apos;s included
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}
