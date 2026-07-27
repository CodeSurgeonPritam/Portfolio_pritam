"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Dot, ArrowRight, MonitorSmartphone } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import ProjectModal from "@/components/ui/ProjectModal";
import { projects, type Project } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Full-bleed card background — a real screenshot if set in data.ts, a placeholder otherwise. */
function ProjectMedia({ project }: { project: Project }) {
  const image = project.images?.desktop ?? project.images?.mobile;

  return (
    <div className="absolute inset-0">
      {image ? (
        <Image
          src={image}
          alt={`${project.name} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 78vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ededed] to-[#b4b4b4]">
          <MonitorSmartphone
            size={72}
            strokeWidth={1.25}
            className="text-[#15130f]/20"
          />
        </div>
      )}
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

          // parallax the giant index number inside each panel
          const panels = gsap.utils.toArray<HTMLElement>(".panel");
          panels.forEach((p) => {
            const num = p.querySelector<HTMLElement>(".panel-index");
            if (!num) return;
            gsap.fromTo(
              num,
              { xPercent: 15 },
              {
                xPercent: -15,
                ease: "none",
                scrollTrigger: {
                  trigger: p,
                  containerAnimation: tween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              }
            );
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
            Production products used by real teams and thousands of customers.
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
            className="flex w-max snap-x snap-mandatory gap-6 px-6 pb-4 md:snap-none md:px-10"
          >
            {projects.map((p, i) => {
              const cardClassName =
                "panel glass group relative h-[65vh] w-[85vw] shrink-0 cursor-pointer snap-center overflow-hidden rounded-3xl transition-colors hover:border-accent/40 sm:h-[60vh] sm:w-[70vw] md:h-[54dvh] md:w-[78vw] lg:w-[70vw]";

              const cardBody = (
                <>
                  <ProjectMedia project={p} />

                  {/* scrim — keeps overlaid text legible over any background image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/10" />

                  {/* extra frosted blur behind the overlaid text, fading out toward the top */}
                  <div className="absolute inset-0 backdrop-blur-lg [mask-image:linear-gradient(to_top,black,black_35%,transparent_75%)]" />

                  {/* giant faded index */}
                  <span
                    aria-hidden
                    className="panel-index pointer-events-none absolute -bottom-8 -right-2 select-none font-display text-[10rem] font-bold leading-none text-white/[0.07] md:text-[13rem]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* content overlay */}
                  <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-7 md:p-8">
                    <span className="inline-flex w-fit items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-accent backdrop-blur-sm">
                      <Dot size={16} className="-mx-1.5" />
                      {p.status}
                    </span>
                    <h3 className="mt-4 line-clamp-2 font-display text-2xl font-semibold uppercase leading-tight tracking-tight text-fg transition-colors group-hover:text-accent md:text-4xl">
                      {p.name}
                    </h3>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                      {p.meta}
                    </p>
                    <p className="mt-3 line-clamp-2 max-w-lg text-sm leading-relaxed text-fg/80 md:text-base">
                      {p.summary}
                    </p>

                    <div className="mt-6 flex items-end justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {p.stack.map((s) => (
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
                </>
              );

              if (p.href) {
                return (
                  <a
                    key={p.name}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    data-cursor-label="Visit live"
                    aria-label={`Visit live — ${p.name}`}
                    className={cardClassName}
                  >
                    {cardBody}
                  </a>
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
                >
                  {cardBody}
                </div>
              );
            })}

            {/* closing CTA card */}
            <div className="panel relative flex h-[65vh] w-[85vw] shrink-0 snap-center flex-col items-start justify-center gap-6 rounded-3xl border border-dashed border-line px-8 sm:h-[60vh] sm:w-[60vw] md:h-[54dvh] md:w-[32vw] md:px-10">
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
