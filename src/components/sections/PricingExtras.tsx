"use client";

import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { INCLUDED, type PricingMode } from "@/lib/data";

const MODES: { id: PricingMode; label: string; helper: string }[] = [
  { id: "monthly", label: "Monthly", helper: "Ongoing retainer — pause or cancel anytime." },
  { id: "project", label: "Per Project", helper: "Fixed scope, fixed timeline, agreed upfront." },
];

export default function PricingExtras() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="mx-auto max-w-5xl px-6 pb-28 md:px-10 md:pb-40">
      <div data-reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/70">
          Side by side
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          Compare both ways of working
        </h2>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {MODES.map((m) => (
          <div key={m.id} data-reveal className="glass rounded-2xl p-6 md:p-8">
            <h3 className="font-display text-xl font-semibold tracking-tight text-fg">
              {m.label}
            </h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">
              {m.helper}
            </p>
            <ul className="mt-6 space-y-4">
              {INCLUDED[m.id].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check size={18} strokeWidth={2} className="shrink-0 text-fg/60" />
                  <span className="text-sm text-fg/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-line pt-10">
        <p data-reveal className="mr-auto max-w-sm text-base leading-relaxed text-muted">
          Want to see what&apos;s actually included in a build?
        </p>
        <Link
          href="/services"
          data-reveal
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-fg transition-colors hover:border-accent/40"
        >
          See services
          <ArrowUpRight size={15} />
        </Link>
        <Link
          href="/contact"
          data-reveal
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-accent-fg transition-transform hover:scale-[1.03]"
        >
          Get in touch
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  );
}
