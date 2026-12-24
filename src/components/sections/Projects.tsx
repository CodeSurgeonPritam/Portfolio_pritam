"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, CircleDot, Lock, MonitorSmartphone, Play } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import HeadingArc from "@/components/ui/HeadingArc";
import SpotlightButton from "@/components/ui/SpotlightButton";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects, socials, type Project } from "@/lib/data";

// Copies of the list per half of the looping track — each half must be wider
// than the viewport, or the loop seam shows on wide screens.
const COPIES_PER_HALF = 3;

const host = (href?: string) =>
  href ? new URL(href).host.replace(/^www\./, "") : undefined;

function ProjectCard({ project, hidden }: { project: Project; hidden: boolean }) {
  const image = project.images?.desktop ?? project.images?.mobile;
  const style = project.tint ? ({ "--tint": project.tint } as CSSProperties) : undefined;
  const tab = hidden ? -1 : undefined;

  return (
    <article
      aria-hidden={hidden || undefined}
      style={style}
      className="group relative w-[min(82vw,26rem)] shrink-0 md:w-[30rem]"
    >
      {/* card-sized link under the content, so the Play badge can be its own link */}
      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tab}
          data-cursor="hover"
          data-cursor-label="Visit live"
          aria-label={`Visit live — ${project.name}`}
          className="absolute inset-0 z-[5] rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        />
      )}

      {/* framed screenshot */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0e] p-1.5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] transition-colors duration-500 group-hover:border-white/20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 left-1/2 h-40 w-2/3 -translate-x-1/2 rounded-full bg-[var(--tint,white)] opacity-[0.12] blur-3xl transition-opacity duration-500 group-hover:opacity-30"
        />
        <div className="relative overflow-hidden rounded-[1.1rem] border border-white/[0.06]">
          <div className="flex h-8 items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3">
            <div className="flex gap-1">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-2 w-2 rounded-full bg-white/[0.12]" />
              ))}
            </div>
            <div className="mx-auto flex min-w-0 items-center gap-1 text-[11px] text-muted">
              <Lock size={9} className="shrink-0" />
              <span className="truncate">{host(project.href) ?? project.name}</span>
            </div>
            <span className="w-8" />
          </div>
          {image ? (
            <Image
              src={image}
              alt={`${project.name} preview`}
              width={1920}
              height={1200}
              sizes="(max-width: 768px) 82vw, 30rem"
              className="block h-auto w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-[#ededed] to-[#b4b4b4]">
              <MonitorSmartphone size={56} strokeWidth={1.25} className="text-[#15130f]/20" />
            </div>
          )}
        </div>
      </div>

      {/* details */}
      <div className="pointer-events-none relative z-10 px-1 pt-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.tags?.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-fg/70"
            >
              {t}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-fg/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tint,currentColor)] shadow-[0_0_8px_var(--tint,currentColor)]" />
            {project.status}
          </span>
        </div>
        <div className="mt-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-[1.75rem] font-medium leading-tight tracking-[-0.02em] text-fg">
              {project.name}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>
          </div>
          <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-fg/70 transition-all duration-300 group-hover:border-white/30 group-hover:bg-fg group-hover:text-bg">
            <ArrowUpRight size={17} />
          </span>
        </div>
        {project.playStore && (
          <a
            href={project.playStore}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={tab}
            data-cursor-label="Google Play"
            className="pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-fg/85 transition-colors hover:border-white/30 hover:text-fg"
          >
            <Play size={11} className="fill-current" />
            Get it on Google Play
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useScrollReveal<HTMLElement>();
  const github = socials.find((s) => s.label === "GitHub")?.href;
  const half = Array.from({ length: COPIES_PER_HALF }, () => projects).flat();

  return (
    <section id="projects" ref={ref} className="relative scroll-mt-20 overflow-hidden py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* centered header with arc glow, matching the rest of the site */}
        <div className="relative text-center">
          <HeadingArc />
          <span
            data-reveal
            className="badge-lines relative inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-fg/80 backdrop-blur-sm"
          >
            <CircleDot size={11} className="text-accent" />
            <span className="shimmer-text">Projects</span>
          </span>
          <h2
            data-reveal
            className="relative mt-6 font-display text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-fg md:text-[2.75rem]"
          >
            Things I&apos;ve <em className="serif-italic">shipped</em>
          </h2>
          <p
            data-reveal
            className="relative mx-auto mt-5 max-w-md text-base leading-relaxed text-muted"
          >
            Products I&apos;ve designed, built and shipped end-to-end — live on
            the web and Google Play.
          </p>
          {github && (
            <div data-reveal className="relative mt-8 flex justify-center">
              <SpotlightButton
                href={github}
                target="_blank"
                className="btn-glow rounded-full bg-black px-5 py-3 text-sm font-medium text-fg ring-1 ring-white/15 transition duration-300 hover:ring-white/30"
              >
                <GithubIcon size={15} />
                See more on GitHub
              </SpotlightButton>
            </div>
          )}
        </div>
      </div>

      {/* endless row — pauses on hover; falls back to a swipeable row with reduced motion */}
      <div
        data-reveal
        className="group/row mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto"
      >
        <div className="flex w-max animate-[marquee_70s_linear_infinite] group-hover/row:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-6 pr-6 md:gap-8 md:pr-8">
              {half.map((p, i) => (
                <ProjectCard
                  key={`${copy}-${i}`}
                  project={p}
                  hidden={copy === 1 || i >= projects.length}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
