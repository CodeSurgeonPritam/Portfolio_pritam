"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ArrowRight, Lock, MonitorSmartphone, Play } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import ProjectModal from "@/components/ui/ProjectModal";
import { projects, type Project } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const host = (href?: string) =>
  href ? new URL(href).host.replace(/^www\./, "") : undefined;

/** Browser-window frame around the screenshot, so every card reads as a live product. */
function ProjectWindow({ project, index }: { project: Project; index: number }) {
  const image = project.images?.desktop ?? project.images?.mobile;

  return (
    <>
      {/* window chrome */}
      <div className="relative flex h-11 shrink-0 items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((d) => (
            <span key={d} className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
          ))}
        </div>
        <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted">
          <Lock size={10} className="shrink-0" />
          <span className="truncate">{host(project.href) ?? project.name}</span>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-muted/60">
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* screenshot — shown whole, never cropped */}
      <div className="relative overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={`${project.name} preview`}
            width={1920}
            height={1200}
            sizes="(max-width: 768px) 85vw, 60vw"
            className="block h-auto w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] hoverable:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-[#ededed] to-[#b4b4b4]">
            <MonitorSmartphone size={72} strokeWidth={1.25} className="text-[#15130f]/20" />
          </div>
        )}
        {/* fades in under the hover panel so it sits on a calm base */}
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 transition-opacity duration-500 hoverable:block hoverable:group-hover:opacity-100 hoverable:group-focus-within:opacity-100" />
      </div>
    </>
  );
}

/** Name, summary, stack and links — a glass panel that rises on hover (desktop), always shown below on touch. */
function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="pointer-events-none relative z-10 flex flex-1 flex-col gap-5 p-5 sm:p-6 hoverable:absolute hoverable:inset-x-3 hoverable:bottom-3 hoverable:flex-row hoverable:items-end hoverable:justify-between hoverable:rounded-2xl hoverable:border hoverable:border-white/10 hoverable:bg-black/65 hoverable:p-6 hoverable:opacity-0 hoverable:backdrop-blur-sm hoverable:translate-y-4 hoverable:transition-[opacity,transform] hoverable:duration-500 hoverable:ease-[cubic-bezier(0.22,1,0.36,1)] hoverable:group-hover:translate-y-0 hoverable:group-hover:opacity-100 hoverable:group-focus-within:translate-y-0 hoverable:group-focus-within:opacity-100">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-fg/80">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tint,currentColor)] shadow-[0_0_10px_var(--tint,currentColor)]" />
          {project.status}
        </span>
        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
          {project.name}
        </h3>
        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          {project.meta}
        </p>
        <p className="mt-3 line-clamp-3 max-w-xl text-sm leading-relaxed text-fg/75 hoverable:line-clamp-2">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-fg/60"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto flex shrink-0 items-center gap-2">
        {project.playStore && (
          <a
            href={project.playStore}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="Google Play"
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fg/85 transition-colors hover:border-white/40 hover:text-fg"
          >
            <Play size={12} className="fill-current" />
            Google Play
          </a>
        )}
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-fg text-bg transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </div>
  );
}

export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const trackEl = track.current;
          const vpEl = viewport.current;
          if (!trackEl || !vpEl || !pin.current) return;

          gsap.set(vpEl, { overflow: "hidden" });
          const distance = () =>
            Math.max(0, trackEl.scrollWidth - window.innerWidth);

          const tween = gsap.to(trackEl, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin.current,
              start: "top top",
              end: () => "+=" + distance(),
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (bar.current)
                  bar.current.style.transform = `scaleX(${self.progress})`;
              },
            },
          });

          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
            gsap.set(vpEl, { clearProps: "overflow" });
          };
        }
      );

      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section id="projects" ref={section} className="relative scroll-mt-20">
      <div className="px-6 pt-28 md:px-10 md:pt-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            overline="Selected Work"
            lead="Things I've"
            accent="shipped"
          />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Products I&apos;ve designed, built and shipped end-to-end — live on
            the web and Google Play.
            <span className="mt-2 hidden items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-accent md:flex">
              Scroll to explore <ArrowRight size={14} />
            </span>
          </p>
        </div>
      </div>

      {/* pinned horizontal gallery (desktop) / native scroll (mobile) */}
      <div
        ref={pin}
        className="relative mt-10 md:mt-16 md:flex md:h-dvh md:flex-col md:justify-center"
      >
        <div
          ref={viewport}
          className="no-scrollbar overflow-x-auto md:overflow-hidden"
        >
          <div
            ref={track}
            className="flex w-max snap-x snap-mandatory gap-6 px-6 pb-4 md:snap-none md:gap-8 md:px-10"
          >
            {projects.map((p, i) => {
              // Desktop width keeps the window (chrome + 16:10 shot) inside 60dvh.
              const cardClassName =
                "panel group relative flex w-[85vw] shrink-0 cursor-pointer snap-center flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0c0c0e] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] transition-colors duration-500 hover:border-white/20 sm:w-[70vw] md:w-[min(70vw,calc((60dvh_-_2.75rem)_*_1.6))]";
              const style = p.tint ? ({ "--tint": p.tint } as CSSProperties) : undefined;

              const cardBody = (
                <>
                  {/* brand glow + hairline */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-28 left-1/2 h-56 w-2/3 -translate-x-1/2 rounded-full bg-[var(--tint,white)] opacity-[0.12] blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--tint,white)] to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <ProjectWindow project={p} index={i} />
                  <ProjectDetails project={p} />
                </>
              );

              if (p.href) {
                // Card-sized link layered under the details, so the Play badge
                // can be its own link without nesting <a> inside <a>.
                return (
                  <div key={p.name} className={cardClassName} style={style}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      data-cursor-label="Visit live"
                      aria-label={`Visit live — ${p.name}`}
                      className="absolute inset-0 z-[5] rounded-[1.75rem] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
                    />
                    {cardBody}
                  </div>
                );
              }

              return (
                <div
                  key={p.name}
                  data-cursor="hover"
                  data-cursor-label="View Details"
                  role="button"
                  tabIndex={0}
                  aria-label={`View details — ${p.name}`}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive(i);
                    }
                  }}
                  className={cardClassName}
                  style={style}
                >
                  {cardBody}
                </div>
              );
            })}

            {/* closing CTA card — stretches to the project cards' height */}
            <div className="panel relative flex min-h-[50vh] w-[85vw] shrink-0 snap-center flex-col items-start justify-center gap-6 rounded-[1.75rem] border border-dashed border-line px-8 sm:w-[60vw] md:min-h-0 md:w-[28vw] md:px-10">
              <p className="font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-fg md:text-5xl">
                Got a project
                <br />
                in mind?
              </p>
              <MagneticButton
                href="#contact"
                className="rounded-full bg-accent px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-accent-fg"
              >
                Let&apos;s talk <ArrowUpRight size={15} />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* progress line (desktop) */}
        <div className="mx-6 mt-6 hidden h-px bg-line md:mx-10 md:block">
          <div
            ref={bar}
            className="h-full w-full origin-left scale-x-0 bg-accent"
          />
        </div>
      </div>

      {active !== null && (
        <ProjectModal project={projects[active]} onClose={() => setActive(null)} />
      )}
    </section>
  );
}
