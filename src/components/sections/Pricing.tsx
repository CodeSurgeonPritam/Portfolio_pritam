"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, CircleDot, ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SpotlightButton from "@/components/ui/SpotlightButton";
import { profile } from "@/lib/data";

/**
 * Real rates. Update here whenever they change.
 */
const PRICING: { monthly: number | null; perProject: number | null } = {
  monthly: 3000,
  perProject: 1500,
};

type Mode = "monthly" | "project";

const TABS = [
  { id: "monthly", label: "Monthly" },
  { id: "project", label: "Per Project" },
] as const;

const INCLUDED: Record<Mode, string[]> = {
  monthly: [
    "Full-stack build (UI + API + database)",
    "Regular progress updates",
    "Clean, typed code you fully own",
    "Ongoing collaboration",
    "Pause or cancel anytime",
  ],
  project: [
    "Full-stack build (UI + API + database)",
    "Fixed scope & timeline",
    "Clean, typed code you fully own",
    "Revisions included",
    "Post-launch support window",
  ],
};

const HELPER: Record<Mode, string> = {
  monthly: "Ongoing retainer — pause or cancel anytime.",
  project: "Starting price — final quote once the scope is agreed.",
};

/** Fade's double-bordered card: a hairline frame around an inner panel lit from the top. */
function NestedCard({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-3xl border border-white/[0.06] p-1.5 ${className}`}>
      <div className="h-full rounded-[1.25rem] border border-white/[0.06] bg-gradient-to-b from-white/[0.045] via-transparent to-transparent p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}

export default function Pricing() {
  const ref = useScrollReveal<HTMLElement>();
  const [mode, setMode] = useState<Mode>("monthly");

  const value = mode === "monthly" ? PRICING.monthly : PRICING.perProject;
  const activeIndex = TABS.findIndex((t) => t.id === mode);

  return (
    <section id="pricing" ref={ref} className="relative scroll-mt-20 py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* centered header */}
        <div className="text-center">
          <span
            data-reveal
            className="badge-lines relative inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-fg/80 backdrop-blur-sm"
          >
            <CircleDot size={11} className="text-accent" />
            <span className="shimmer-text">Pricing</span>
          </span>
          <h2
            data-reveal
            className="mt-6 font-display text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-fg md:text-[2.75rem]"
          >
            Simple pricing, <em className="serif-italic">no surprises</em>
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
            Choose the way of working that fits your project.
          </p>
        </div>

        {/* outer panel — lit softly from the top-left */}
        <div
          data-reveal
          className="relative mt-16 overflow-hidden rounded-[1.75rem] border border-white/[0.07] bg-black p-4 sm:p-6 md:p-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background:radial-gradient(55%_45%_at_12%_0%,rgba(255,255,255,0.07),transparent_70%)]"
          />

          <div className="relative grid gap-8 md:grid-cols-[1fr_1.15fr] md:gap-10">
            {/* left — tabs, price, CTA, intro-call card */}
            <div className="flex flex-col">
              <div className="px-2 pt-2 md:px-0 md:pt-0">
                {/* tabs: raised pill on the active one, glowing hairline slides beneath */}
                <div role="tablist" aria-label="Pricing model" className="relative inline-grid grid-cols-2">
                  {TABS.map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={mode === t.id}
                      onClick={() => setMode(t.id)}
                      className={`relative w-32 rounded-t-xl px-4 py-2.5 text-[15px] transition-colors duration-300 ${
                        mode === t.id
                          ? "border-t border-white/15 bg-gradient-to-b from-white/[0.07] to-transparent text-fg"
                          : "border-t border-transparent text-muted hover:text-fg"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  <span
                    aria-hidden
                    className="absolute -bottom-px left-0 h-px w-32 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: `translateX(${activeIndex * 100}%)` }}
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent" />
                    <span className="absolute inset-x-4 top-0 h-6 [background:radial-gradient(50%_100%_at_50%_0%,rgba(255,255,255,0.22),transparent)]" />
                  </span>
                </div>

                <div key={mode} className="mt-10 animate-[blurIn_0.5s_ease]">
                  <div className="flex items-baseline gap-2">
                    {value ? (
                      <>
                        <span className="font-display text-6xl font-medium tracking-[-0.03em] text-fg md:text-7xl">
                          ${value.toLocaleString("en-US")}
                        </span>
                        <span className="text-2xl text-muted md:text-3xl">
                          {mode === "monthly" ? "/month" : "/project"}
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-6xl font-medium tracking-[-0.03em] text-fg md:text-7xl">
                        Custom
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-muted">{HELPER[mode]}</p>
                </div>

                <div className="mt-8 pb-4 md:pb-16">
                  <SpotlightButton
                    href="#contact"
                    className="btn-glow rounded-full bg-black px-6 py-3.5 text-[15px] font-medium text-fg ring-1 ring-white/15 transition duration-300 hover:ring-white/30"
                  >
                    <ArrowUpRight size={16} />
                    Get Started Now
                  </SpotlightButton>
                </div>
              </div>

              {/* low-commitment option (Fade's demo-offer card) */}
              <NestedCard className="mt-10 md:mt-auto">
                <a href={`mailto:${profile.email}`} className="group block">
                  <h3 className="text-lg font-medium text-fg">Intro call</h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                    Talk through your project and get a scoped estimate before you
                    commit to anything.
                  </p>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-medium tracking-[-0.03em] text-fg">
                      Free
                    </span>
                    <span className="text-[15px] text-fg/70 transition-colors group-hover:text-fg">
                      book by email
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="self-center text-fg/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                    />
                  </p>
                </a>
              </NestedCard>
            </div>

            {/* right — what's included + note */}
            <NestedCard>
              <div key={mode} className="animate-[blurIn_0.5s_ease]">
                <h3 className="text-lg font-semibold text-fg/90">What&apos;s included</h3>
                <ul className="mt-7 space-y-6">
                  {INCLUDED[mode].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Check size={18} strokeWidth={1.75} className="shrink-0 text-fg/50" />
                      <span className="text-[17px] text-fg/90">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* a note from me — not a client testimonial */}
                <div className="mt-12">
                  <div className="flex items-center gap-3">
                    <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-white/20">
                      <Image
                        src={profile.photo}
                        alt=""
                        fill
                        sizes="44px"
                        className="scale-110 object-cover grayscale"
                      />
                    </span>
                    <div>
                      <p className="text-sm text-fg/85">{profile.name}</p>
                      <p className="text-xs text-muted">{profile.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                    &ldquo;I&apos;ve shipped tooling used by 5,000+ active users
                    across 5+ products in production — you get that same care on
                    yours.&rdquo;
                  </p>
                </div>
              </div>
            </NestedCard>
          </div>
        </div>
      </div>
    </section>
  );
}
