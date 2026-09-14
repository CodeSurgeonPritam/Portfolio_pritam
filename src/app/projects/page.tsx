import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Dot } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectMedia from "@/components/ui/ProjectMedia";
import { projects, slugify, profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `Projects — ${profile.name}`,
  description:
    "Production products and case studies — full-stack web and mobile apps shipped for real teams and thousands of users.",
};

export default function ProjectsPage() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pb-28 pt-32 md:px-10 md:pb-40 md:pt-44">
      <SectionHeading overline="Selected Work" lead="All" accent="projects" />
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
        Production products used by real teams and thousands of customers —
        pick one to see the full case study.
      </p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Link
            key={p.name}
            href={`/projects/${slugify(p.name)}`}
            data-cursor="hover"
            data-cursor-label="View case study"
            className="glass group relative flex h-[26rem] shrink-0 cursor-pointer overflow-hidden rounded-3xl transition-colors hover:border-accent/40"
          >
            <ProjectMedia project={p} />

            <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/10" />
            <div className="absolute inset-0 backdrop-blur-lg [mask-image:linear-gradient(to_top,black,black_35%,transparent_75%)]" />

            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-8 -right-2 select-none font-display text-[9rem] font-bold leading-none text-white/[0.07]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-7">
              <span className="inline-flex w-fit items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-accent backdrop-blur-sm">
                <Dot size={16} className="-mx-1.5" />
                {p.status}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold uppercase leading-tight tracking-tight text-fg transition-colors group-hover:text-accent">
                {p.name}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                {p.meta}
              </p>

              <div className="mt-5 flex items-end justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.stack.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[11px] text-fg/70 backdrop-blur-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-black/20 text-muted backdrop-blur-sm transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
