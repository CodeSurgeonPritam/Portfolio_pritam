"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ChevronDown, SquareStack, Mail } from "lucide-react";
import { profile, socials } from "@/lib/data";
import SpotlightButton from "@/components/ui/SpotlightButton";
import CircularBadge from "@/components/ui/CircularBadge";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const silkScrub = useRef<HTMLDivElement>(null);
  const silkMouse = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Fade-style entrance: every beat resolves out of a blur, in sequence.
        const title = section.current?.querySelector<HTMLElement>("[data-hero-title]");
        const split = title ? SplitText.create(title, { type: "words" }) : null;
        const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");
        const portrait = section.current?.querySelector<HTMLElement>("[data-hero-portrait]");
        const overline =
          section.current?.querySelector<HTMLElement>("[data-hero-overline]") ??
          null;

        gsap.set(silkScrub.current, { opacity: 0, filter: "blur(30px)" });
        if (overline) gsap.set(overline, { opacity: 0, filter: "blur(8px)" });
        if (split) gsap.set(split.words, { opacity: 0, y: 12, filter: "blur(12px)" });
        if (title) gsap.set(title, { opacity: 1 }); // CSS pre-hides it until the words take over
        if (portrait) gsap.set(portrait, { opacity: 0, scale: 0.94, filter: "blur(18px)" });
        gsap.set(fades, { opacity: 0, y: 16, filter: "blur(10px)" });

        const intro = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out", clearProps: "filter" },
        });
        intro.to(silkScrub.current, { opacity: 1, filter: "blur(0px)", duration: 1.6, ease: "power2.out" });
        if (overline)
          intro.to(overline, { opacity: 1, filter: "blur(0px)", duration: 0.6 }, 0.2);
        if (split)
          intro.to(
            split.words,
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, stagger: 0.07 },
            0.3
          );
        if (portrait)
          intro.to(portrait, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2 }, 0.45);
        intro.to(
          fades,
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.1 },
          0.75
        );

        intro.play();

        // scroll parallax
        const scrub = {
          trigger: section.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to(left.current, {
          yPercent: -12,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: scrub,
        });
        gsap.to(silkScrub.current, {
          yPercent: 16,
          ease: "none",
          scrollTrigger: scrub,
        });

        // subtle mouse parallax on the silk + floating photo card
        let onMove: ((e: MouseEvent) => void) | null = null;
        if (window.matchMedia("(pointer: fine)").matches) {
          const sx = gsap.quickTo(silkMouse.current, "xPercent", {
            duration: 1.1,
            ease: "power3",
          });
          const sy = gsap.quickTo(silkMouse.current, "yPercent", {
            duration: 1.1,
            ease: "power3",
          });
          const cards = gsap.utils.toArray<HTMLElement>("[data-depth]");
          const movers = cards.map((c) => ({
            x: gsap.quickTo(c, "x", { duration: 1, ease: "power3" }),
            y: gsap.quickTo(c, "y", { duration: 1, ease: "power3" }),
            d: parseFloat(c.dataset.depth || "1"),
          }));

          onMove = (e: MouseEvent) => {
            const px = e.clientX / window.innerWidth - 0.5;
            const py = e.clientY / window.innerHeight - 0.5;
            sx(px * 6);
            sy(py * 6);
            movers.forEach((m) => {
              m.x(px * m.d * -26);
              m.y(py * m.d * -20);
            });
          };
          window.addEventListener("mousemove", onMove);
        }

        return () => {
          split?.revert();
          if (onMove) window.removeEventListener("mousemove", onMove);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          ["[data-hero-fade]", "[data-hero-overline]", "[data-hero-portrait]"],
          { opacity: 1, y: 0, scale: 1, filter: "none" }
        );
      });

      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section
      id="top"
      ref={section}
      className="relative flex min-h-screen items-end overflow-hidden"
    >
      {/* backdrops — silky hero image (drifts with scroll + cursor) */}
      <div ref={silkScrub} data-hero-silk className="absolute inset-0">
        <div ref={silkMouse} className="absolute -inset-[8%]">
          <Image
            src="/hero-bg.jpg"
            alt=""
            fill
            loading="eager"
            sizes="100vw"
            className="object-contain mt-10 object-left-[58%] blur-[4px]"
          />
        </div>
      </div>
      {/* darken the left so the headline stays legible over the light streak */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/55 to-transparent" />
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/20 via-transparent to-bg" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pt-28 pb-14 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:px-10 lg:grid-cols-[1.15fr_0.85fr]">
        {/* left column */}
        <div ref={left} className="will-change-transform">
          <p
            data-hero-overline
            className="mb-8 inline-flex items-center gap-2.5 text-[13px] text-muted"
          >
            <span className="radar-ping">
              <span className="radar-ping-wave" />
              <span className="radar-ping-wave radar-ping-wave-2" />
              <span className="radar-ping-ring" />
              <span className="radar-ping-dot" />
            </span>
            available for work
          </p>

          <h1
            data-hero-title
            className="font-display font-medium leading-[1.04] tracking-[-0.035em] text-fg"
            style={{ fontSize: "clamp(2.75rem, 6.5vw, 5.75rem)" }}
          >
            Building products
            <br />
            people <em className="serif-italic text-fg/70">rely on</em>
          </h1>

          <p
            data-hero-fade
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
          >
            I build fast, reliable web products end-to-end — production tools
            trusted by 5,000+ users and the teams that rely on them every day.
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
            <SpotlightButton
              href="#projects"
              className="rounded-full bg-white/[0.08] px-5 py-3 text-sm font-medium text-fg transition duration-300 hover:bg-white/[0.12]"
            >
              <SquareStack size={15} />
              View Projects
            </SpotlightButton>
            <SpotlightButton
              href="#contact"
              className="btn-glow rounded-full bg-black px-5 py-3 text-sm font-medium text-fg ring-1 ring-white/15 transition duration-300 hover:ring-white/30"
            >
              <ArrowUpRight size={15} />
              Get in touch
            </SpotlightButton>
          </div>

          <div
            data-hero-fade
            className="mt-10 flex items-center gap-5 text-muted"
          >
            <a
              href={socials.find((s) => s.label === "GitHub")?.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-fg"
            >
              <GithubIcon size={18} />
            </a>
            <span className="h-4 w-px bg-line" />
            <a
              href={socials.find((s) => s.label === "LinkedIn")?.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-fg"
            >
              <LinkedinIcon size={18} />
            </a>
            <span className="h-4 w-px bg-line" />
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="transition-colors hover:text-fg"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* right column — portrait card + rotating badge + proof */}
        <div data-hero-portrait className="flex flex-col items-center lg:items-end">
          <div data-depth="0.7" className="relative w-full max-w-sm will-change-transform">
            {/* rotating circular badge */}
            <CircularBadge
              text="PRITAM KUMAR • FULL STACK DEVELOPER • "
              className="absolute -right-6 -top-6 z-1 h-24 w-24 sm:-right-10 sm:-top-8 sm:h-32 sm:w-32 md:-right-20 md:h-36 md:w-36"
            />

            {/* portrait card */}
            <div className="relative aspect-square w-full rotate-8 overflow-hidden rounded-[2rem] bg-[#ece9e3] ring-1 ring-white/10 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] z-10">
              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 1024px) 85vw, 30vw"
                  className="object-cover scale-110 grayscale transition duration-300 hover:grayscale-0"
                  loading="eager"
                  fetchPriority="high"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#efece6] to-[#d9d5cc]">
                  <span className="font-display text-8xl font-bold tracking-tight text-[#15130f]">
                    {profile.initials}
                  </span>
                  <span className=" text-[11px] text-[#15130f]/50">
                    your photo → public/profile.jpg
                  </span>
                </div>
              )}
            </div>

            {/* honest proof row (replaces Fade's fabricated star rating) */}
            <div className="mt-5 flex items-center gap-2.5 text-[13px] tracking-tight text-muted">
              <span className="flex items-center gap-1.5 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              5,000+ users · 5+ products in production
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-fg lg:block"
      >
        <ChevronDown size={22} className="animate-bounce" />
      </a>
    </section>
  );
}
