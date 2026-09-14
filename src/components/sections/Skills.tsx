"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type Lenis from "lenis";
import {
  Braces,
  LayoutTemplate,
  Boxes,
  Server,
  ShieldCheck,
  Database,
  ShoppingBag,
  Smartphone,
  Cloud,
  Wrench,
  Radio,
  Sparkles,
  GitBranch,
  CircleDot,
  Asterisk,
} from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { skillGroups } from "@/lib/data";

const ICONS: Record<string, typeof Braces> = {
  "Frontend Engineering": LayoutTemplate,
  "State & Data Management": Boxes,
  "Backend Engineering": Server,
  "Authentication & Security": ShieldCheck,
  Database: Database,
  "Commerce Engineering": ShoppingBag,
  "Mobile Development": Smartphone,
  "Cloud & DevOps": Cloud,
  "Developer Experience": Wrench,
  "Real-time Systems": Radio,
  "AI Engineering": Sparkles,
  "Engineering Practices": GitBranch,
};

const BLURB: Record<string, string> = {
  "Frontend Engineering": "Building fast, accessible, production-grade interfaces.",
  "State & Data Management": "Keeping client state, forms and data fetching predictable.",
  "Backend Engineering": "APIs and services built to hold up under real load.",
  "Authentication & Security": "Locking down access without getting in the user's way.",
  Database: "Modeling and querying data that scales cleanly.",
  "Commerce Engineering": "Shopify-powered commerce, subscriptions and billing, end to end.",
  "Mobile Development": "Taking the same product logic to iOS and Android.",
  "Cloud & DevOps": "Where I ship, host and collaborate.",
  "Developer Experience": "The daily toolkit that keeps quality high and iteration fast.",
  "Real-time Systems": "Live updates, queues and background work, done right.",
  "AI Engineering": "Working faster with AI in the loop.",
  "Engineering Practices": "The habits and architecture choices behind every project.",
};

/** Comparison-style pill — top hairline border with a soft glow band. */
function SkillPill({ label }: { label: string }) {
  return (
    <div className="relative overflow-hidden rounded-t-2xl border-t-2 border-white/[0.14] bg-transparent px-4 py-3.5">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-10 [background:radial-gradient(70%_100%_at_50%_0%,rgba(255,255,255,0.07),transparent)]"
      />
      <div className="relative flex items-center gap-3">
        <Asterisk size={22} className="text-white" />
        <span className="text-sm text-muted">{label}</span>
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useScrollReveal<HTMLElement>();
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const n = skillGroups.length;

  // Panels are stacked (col/row-start-1) so the grid never collapses to 0
  // before this runs, but that stack sizes to the TALLEST group by default
  // (groups range from 1 subgroup to 7) — so measure the active panel and
  // pin the wrapper to just its height, animating between sizes instead of
  // leaving a permanent gap sized for the biggest group.
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [panelHeight, setPanelHeight] = useState<number>();
  // The panel wrapper — scrolled into view on mobile after a manual tap,
  // since the index list sits above the panel there instead of beside it.
  const wrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = panelRefs.current[active];
      if (el) setPanelHeight(el.scrollHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // Tracks the same breakpoint where this section's layout switches from
  // side-by-side (list + panel) to stacked (list above panel) — "mobile"
  // for this component specifically.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Auto-rotate only on desktop — on mobile there's no hover to pause it,
  // so it would just keep changing the panel out from under someone reading.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || isMobile) return;
    const id = window.setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % n);
    }, 3000);
    return () => window.clearInterval(id);
  }, [n, isMobile]);

  // Manual selection from the index list — on mobile also scroll the
  // (now correctly-sized) panel into view, since tapping an item above it
  // wouldn't otherwise show that the selection actually changed anything.
  const selectGroup = (i: number) => {
    setActive(i);
    if (!isMobile) return;
    const el = wrapRef.current;
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -88 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Lets other sections (e.g. About's focus areas) jump straight to a group.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      const idx = skillGroups.findIndex((g) => g.title === title);
      if (idx !== -1) {
        paused.current = true;
        setActive(idx);
      }
    };
    window.addEventListener("skills:select", onSelect);
    return () => window.removeEventListener("skills:select", onSelect);
  }, []);

  return (
    <section
      id="skills"
      ref={ref}
      className="relative scroll-mt-20 overflow-hidden border-y border-line bg-surface/30 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* centered header with arc glow, matching the rest of the site */}
        <div className="relative text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 -top-32 h-120 w-120 max-w-[80vw] -translate-x-1/2 rounded-full [background:radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_60%)]"
          />
          <span
            data-reveal
            className="relative inline-flex items-center gap-2 rounded-full border border-line bg-surface/50 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted"
          >
           <CircleDot size={13} className="text-accent" />
          <span className="shimmer-text">Skills</span>
          </span>
          <h2
            data-reveal
            className="relative mt-6 font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl md:text-6xl"
          >
            Skills &amp; <em className="serif-italic">stack</em>
          </h2>
          <p
            data-reveal
            className="relative mx-auto mt-5 max-w-md text-base leading-relaxed text-muted"
          >
            The technologies I reach for to design, build and ship production
            web applications end-to-end.
          </p>
        </div>

        {/* index list (left) + active category panel (right) */}
        <div
          data-reveal
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          className="mt-16 grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
        >
          <div className="border-t border-line">
            {skillGroups.map((g, i) => {
              const isActive = i === active;
              return (
                <button
                  key={g.title}
                  onClick={() => selectGroup(i)}
                  className="group flex w-full items-center gap-6 border-b border-line py-5 text-left"
                >
                  <span
                    className={`font-display text-xl tabular-nums transition-colors duration-300 ${
                      isActive ? "text-accent" : "text-fg/15"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-2xl font-semibold tracking-tight transition-colors duration-300 sm:text-3xl ${
                      isActive
                        ? "text-fg"
                        : "text-muted group-hover:text-fg/70"
                    }`}
                  >
                    {g.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* All groups stack in the same grid cell (col/row-start-1) as a
              layout fallback so nothing collapses before JS measures — but
              the wrapper's real height is pinned in JS to just the active
              panel (see panelHeight above) and animated between sizes, so
              switching groups neither jumps nor leaves a gap sized for the
              biggest one. */}
          <div
            ref={wrapRef}
            className="relative grid overflow-hidden pt-1 transition-[height] duration-500 ease-out scroll-mt-24"
            style={panelHeight !== undefined ? { height: panelHeight } : undefined}
          >
            {skillGroups.map((g, i) => {
              const isActive = i === active;
              const GroupIcon = ICONS[g.title] ?? Braces;
              return (
                <div
                  key={g.title}
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 self-start transition-[opacity,transform] duration-500 ease-out ${
                    isActive
                      ? "opacity-100 translate-x-0"
                      : "pointer-events-none opacity-0 -translate-x-3"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                      <GroupIcon size={22} />
                    </span>
                    <div>
                      <p className="font-display text-2xl font-semibold tracking-tight text-fg">
                        {g.title}
                      </p>
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                        {g.subGroups.reduce((n, sg) => n + sg.skills.length, 0)} skills
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
                    {BLURB[g.title]}
                  </p>

                  <div className="mt-8 space-y-7">
                    {g.subGroups.map((sg) => (
                      <div key={sg.label}>
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent/70">
                          {sg.label}
                        </p>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {sg.skills.map((s) => (
                            <SkillPill key={s} label={s} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
