"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Global smooth-scroll provider. Syncs Lenis with the GSAP ticker so
 * ScrollTrigger stays in lockstep with the smoothed scroll position
 * (the standard recipe from the build-prompt library).
 *
 * Respects prefers-reduced-motion: when set, we skip Lenis entirely and
 * let the browser scroll natively while GSAP tweens are disabled elsewhere.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Let content lay out, then recalc trigger positions.
    const refresh = () => ScrollTrigger.refresh();
    const id = window.setTimeout(refresh, 200);

    // Expose for anchor navigation (Navbar uses lenis.scrollTo).
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      window.clearTimeout(id);
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // On every route change: jump to an in-page hash if the new URL has one,
  // otherwise reset to the top — then let ScrollTrigger recompute trigger
  // positions (Projects' pin, every useScrollReveal batch) against the
  // newly-mounted page's settled layout.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    const hash = window.location.hash;
    const target = hash ? document.querySelector(hash) : null;

    if (target) {
      if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -72, immediate: true });
      else target.scrollIntoView({ behavior: "auto", block: "start" });
    } else {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }

    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <>{children}</>;
}
