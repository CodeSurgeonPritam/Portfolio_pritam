"use client";

import { useEffect, useState } from "react";
import type Lenis from "lenis";
import { Menu, X, FileText } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import StyleDock from "@/components/ui/StyleDock";

/** Fade-style bar: full width, hairline bottom border, logo left, links + pill right. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");

  // Scroll-spy: brighten whichever section currently sits in the focus band.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const top = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b
        );
        setActiveHref(`#${top.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -64 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-black/50 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] md:px-10">
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="group flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-fg"
          >
            <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-fg text-[13px] font-bold text-bg transition-transform duration-500 ease-[cubic-bezier(0.37,0,0.63,1)] group-hover:-rotate-6">
              P
              <span className="absolute bottom-[4px] right-[4px] h-[4px] w-[4px] rounded-full bg-accent" />
            </span>
            {profile.firstName}
          </a>

          <div className="flex items-center gap-2 md:gap-7">
            <div className="hidden items-center gap-7 md:flex">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  aria-current={activeHref === l.href ? "true" : undefined}
                  className={`text-sm transition-colors duration-300 ${
                    activeHref === l.href ? "text-fg" : "text-fg/60 hover:text-fg"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </div>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-fg transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:inline-flex"
            >
              <FileText size={14} />
              Résumé
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-fg md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 bg-black/95 backdrop-blur-2xl transition-all duration-500 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => go(e, l.href)}
            className="font-display text-3xl font-medium tracking-tight text-fg"
          >
            {l.label}
          </a>
        ))}
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-6 py-3 text-sm font-medium text-fg"
        >
          <FileText size={14} />
          Résumé
        </a>
      </div>

      <StyleDock />
    </>
  );
}
