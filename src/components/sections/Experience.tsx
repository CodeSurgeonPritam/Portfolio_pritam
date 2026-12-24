"use client";

import Image from "next/image";
import { Asterisk, GraduationCap } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { education, experience, profile } from "@/lib/data";

// Day-to-day stack — the chips box above the timeline.
const CORE_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Redux Toolkit",
  "Tailwind CSS",
  "React Native",
  "Shopify API",
  "REST APIs",
  "Google OAuth",
  "Socket.io",
  "Git",
];

/** Fade's "one behind the wheel": portrait left; skills + role/company/date rows right. */
export default function Experience() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className="relative mx-auto max-w-7xl scroll-mt-20 px-6 py-28 md:px-10 md:py-36"
    >
      <div className="grid items-start gap-14 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* left — label, portrait, proof */}
        <div data-reveal className="mx-auto w-full max-w-sm md:sticky md:top-28">
          <div className="mb-8 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-white/30" />
            <span className="serif-italic text-base text-muted">The one behind the code</span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-white/30" />
          </div>
          <div className="relative mx-auto w-[85%] rotate-3 rounded-[2rem] border border-white/10 bg-[#0c0c0e] p-2 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0">
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#ece9e3]">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                sizes="(max-width: 768px) 75vw, 22rem"
                className="scale-110 object-cover grayscale"
              />
            </div>
          </div>
          <p className="mt-8 flex items-center justify-center gap-2.5 text-[13px] text-muted">
            <span className="flex items-center gap-1.5 text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            5,000+ users · 5+ products in production
          </p>
        </div>

        {/* right — skills box + timeline rows */}
        <div>
          <h2
            data-reveal
            className="font-display text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-fg md:text-[2.75rem]"
          >
            Where I&apos;ve <em className="serif-italic">worked</em>
          </h2>

          <div data-reveal className="mt-8 flex flex-wrap gap-2 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-5">
            {CORE_STACK.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[13px] text-fg/75"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8 border-t border-white/[0.07]">
            {experience.map((job) => (
              <div key={job.company} data-reveal className="border-b border-white/[0.07] py-6">
                <div className="grid gap-1 text-sm sm:grid-cols-[1fr_1.2fr_auto] sm:items-baseline sm:gap-6">
                  <p className="font-medium text-fg">{job.role}</p>
                  <p className="text-fg/70">
                    {job.company}
                    <span className="block text-xs text-muted">{job.location}</span>
                  </p>
                  <p className="text-muted sm:text-right">{job.period}</p>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <Asterisk size={14} className="mt-[3px] shrink-0 text-fg/60" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-8">
            <p className="mb-3 text-xs text-muted">Education</p>
            <div className="flex flex-col gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-5 sm:flex-row sm:items-center">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-fg/80">
                <GraduationCap size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-fg">{education.degree}</p>
                <p className="mt-1 text-[13px] text-muted">{education.school}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                <p className="text-[13px] text-fg/80">{education.period}</p>
                <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 text-xs text-fg/70">
                  {education.score}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
