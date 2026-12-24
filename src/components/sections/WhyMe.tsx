"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BadgeCheck, CircleDot } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { profile, projects } from "@/lib/data";

gsap.registerPlugin(useGSAP);

// Fine grid that fades out from the centre — the backdrop behind Fade's widgets.
const GRID =
  "[background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:2.25rem_2.25rem] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]";

const CARD =
  "relative flex min-h-[38rem] flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.06] via-black to-black";

function Check({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap text-[15px] text-fg/90">
      <BadgeCheck size={20} strokeWidth={1.75} className="shrink-0 text-fg/85" />
      {children}
    </span>
  );
}

// Decorative growth line for the scale card; the number on the marker is the real one.
const CHART_LINE = "M0 96 C 40 92, 60 76, 95 70 S 145 66, 175 52 S 225 64, 255 70 S 295 30, 320 22";
const CHART_AREA = `${CHART_LINE} L 320 120 L 0 120 Z`;
// (175, 52) is a segment endpoint, so it sits exactly on the line.
const MARKER = { x: (175 / 320) * 100, y: (52 / 120) * 100 };

export default function WhyMe() {
  const ref = useScrollReveal<HTMLElement>();
  const chart = useRef<SVGPathElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const path = chart.current;
      if (!path || !grid.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Fade's order: card shells fade in empty, then each card's contents
        // rise up from inside it — headline, portrait, chart card, dial card.
        const group = (n: number) =>
          gsap.utils.toArray<HTMLElement>(`[data-why="${n}"]`, grid.current);
        const rise = { opacity: 0, filter: "blur(6px)", ease: "power3.out", clearProps: "filter" };
        gsap
          .timeline({ scrollTrigger: { trigger: grid.current, start: "top 80%" } })
          .from(group(1), { ...rise, y: 50, duration: 0.8, stagger: 0.08 }, 0.2)
          .from(group(2), { ...rise, y: 140, duration: 1.2 }, 0.35)
          .from(group(3), { ...rise, y: 40, duration: 0.8, stagger: 0.08 }, 0.4)
          .from(group(4), { ...rise, y: 90, duration: 1 }, 0.55)
          .from(group(5), { ...rise, y: 40, scale: 0.94, duration: 1 }, 0.5)
          .from(group(6), { ...rise, y: 40, duration: 0.8, stagger: 0.07 }, 0.8);

        // draw the chart line in as its card arrives
        const len = path.getTotalLength();
        gsap.fromTo(
          path,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: path, start: "top 85%" },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section id="why" ref={ref} className="relative scroll-mt-20 py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* centered header */}
        <div className="text-center">
          <span
            data-reveal
            className="badge-lines relative inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-fg/80 backdrop-blur-sm"
          >
            <CircleDot size={11} className="text-accent" />
            <span className="shimmer-text">Why Me</span>
          </span>
          <h2
            data-reveal
            className="mt-6 font-display text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-fg md:text-[2.75rem]"
          >
            Why Even <em className="serif-italic">Me</em>
          </h2>
          <p data-reveal data-split className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
            I build products that hold up in production and stay easy to change.
          </p>
        </div>

        <div ref={grid} className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* 1 — headline over a portrait rising from the bottom */}
          <div data-reveal className={`${CARD} items-center text-center`}>
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/[0.05] to-transparent"
            />
            <p data-why="1" className="relative z-10 mt-8 text-[11px] font-semibold tracking-[0.12em] text-fg/55">
              - BUILT FOR PRODUCTION -
            </p>
            <p data-why="1" className="relative z-10 mt-3 font-display text-[3.25rem] font-bold leading-[0.92] tracking-[-0.045em] text-fg lg:text-[3.6rem]">
              Full-Stack
              <br />
              Engineer
            </p>
            <div data-why="1" className="relative z-10 mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 px-4 [&>span]:text-sm">
              <Check>Production-Proven</Check>
              <Check>End-to-End Owner</Check>
            </div>
            {/* photo melts into the card: radial mask hides its backdrop edges */}
            <div data-why="2" className="absolute inset-x-0 bottom-0 h-[64%] [mask-image:radial-gradient(ellipse_70%_100%_at_50%_100%,#000_55%,transparent_88%)]">
              <Image
                src={profile.photo}
                alt=""
                fill
                sizes="(max-width: 768px) 90vw, 26rem"
                className="object-cover object-[50%_10%] contrast-125 brightness-90 grayscale"
              />
            </div>
          </div>

          {/* 2 — dial on a framed grid: always in the loop */}
          <div data-reveal className={`${CARD} p-8`}>
            <div data-why="5" className="relative -mx-8 -mt-8 h-[19rem]">
              <div aria-hidden className={`absolute inset-x-10 inset-y-8 ${GRID}`} />
              <div aria-hidden className="absolute inset-x-16 top-16 bottom-20 bg-white/[0.025]" />
              {/* dial, cut off at the bottom by a fade */}
              <div className="absolute inset-x-0 top-8 bottom-0 flex justify-center [mask-image:linear-gradient(to_bottom,#000_55%,transparent_95%)]">
                <div className="relative h-56 w-56 rounded-full border border-white/[0.08] bg-gradient-to-b from-white/[0.08] via-black to-black shadow-[inset_0_2px_24px_rgba(255,255,255,0.06),0_30px_60px_-20px_rgba(0,0,0,0.9)]">
                  <div aria-hidden className="absolute inset-0 animate-[spinSlow_9s_linear_infinite] motion-reduce:animate-none">
                    <span className="absolute left-1/2 top-1/2 h-4 w-[42%] -translate-y-1/2 rounded-full bg-gradient-to-r from-white/[0.03] to-white/[0.18] shadow-[0_6px_14px_rgba(0,0,0,0.6)]" />
                  </div>
                  <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.95)]" />
                </div>
              </div>
            </div>
            <h3 data-why="6" className="mt-auto text-[1.75rem] font-semibold tracking-tight text-fg">
              Always in the loop
            </h3>
            <p data-why="6" className="mt-3 text-[15px] leading-relaxed text-muted">
              Async-first, with <span className="text-fg">regular progress updates</span>{" "}
              and written handoffs, so you always know where things stand.
            </p>
            <div data-why="6" className="my-6 h-px bg-gradient-to-r from-white/15 to-white/5" />
            <div data-why="6" className="flex flex-col gap-3.5">
              <Check>Regular Progress Updates</Check>
              <Check>Code You Fully Own</Check>
            </div>
          </div>

          {/* 3 — growth widget: real users, real products */}
          <div data-reveal className={`${CARD} p-8 md:col-span-2 lg:col-span-1`}>
            <h3 data-why="3" className="text-[1.75rem] font-semibold tracking-tight text-fg">
              Built to scale with you
            </h3>
            <p data-why="3" className="mt-3 text-[15px] leading-relaxed text-muted">
              Production tooling <span className="text-fg">used by 5,000+ users</span>{" "}
              across 5+ products that are live today.
            </p>

            <div data-why="4" className="relative mt-8 flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 pb-5 pt-4">
              <div aria-hidden className={`absolute inset-0 ${GRID}`} />
              <div className="relative flex items-center justify-between gap-2 text-[13px]">
                <span className="rounded-lg bg-white/[0.07] px-3 py-1.5 text-fg/85">Active users</span>
                <span className="rounded-lg bg-black/40 px-3 py-1.5 text-muted">all products</span>
              </div>

              <div className="relative mt-10 h-32">
                <svg viewBox="0 0 320 120" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
                  <defs>
                    <linearGradient id="why-area" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="white" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={CHART_AREA} fill="url(#why-area)" />
                  <path ref={chart} d={CHART_LINE} fill="none" stroke="white" strokeOpacity="0.65" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
                {/* marker on the line, value floating above it */}
                <span
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${MARKER.x}%`, top: `${MARKER.y}%` }}
                >
                  <span className="absolute bottom-full left-1/2 mb-4 -translate-x-1/2 whitespace-nowrap text-sm font-medium text-fg">
                    5,000+
                  </span>
                  <span className="block h-4 w-4 rounded-full border-[3px] border-white/80 bg-black shadow-[0_0_14px_rgba(255,255,255,0.35)]" />
                </span>
              </div>

              <div className="relative mt-auto flex flex-col items-center gap-4 border-t border-white/[0.07] pt-5">
                <div className="flex items-center gap-6">
                  <span className="flex items-center gap-2 text-sm text-fg/85">
                    <span className="relative h-7 w-7 overflow-hidden rounded-full ring-1 ring-white/15">
                      <Image src={profile.photo} alt="" fill sizes="28px" className="object-cover grayscale" />
                    </span>
                    {profile.firstName}
                    <BadgeCheck size={16} className="fill-sky-500 text-black" />
                  </span>
                  <span className="flex items-center gap-2" aria-label={projects.map((p) => p.name).join(", ")}>
                    {projects.map((p) => (
                      <span
                        key={p.name}
                        title={p.name}
                        style={p.tint ? ({ "--tint": p.tint } as CSSProperties) : undefined}
                        className="h-3 w-3 rounded-full bg-[var(--tint,currentColor)] shadow-[0_0_10px_var(--tint,currentColor)]"
                      />
                    ))}
                  </span>
                </div>
                <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm text-fg">
                  5+ Products in Production
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
