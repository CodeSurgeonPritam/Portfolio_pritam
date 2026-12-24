"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Word-by-word blur-in for a heading (Fade's heading reveal). */
export function revealWords(el: HTMLElement, start = "top 85%") {
  const split = SplitText.create(el, { type: "words" });
  gsap.from(split.words, {
    opacity: 0,
    y: 10,
    filter: "blur(8px)",
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.06,
    clearProps: "filter",
    scrollTrigger: { trigger: el, start },
  });
  return split;
}

/**
 * Reusable scroll motion for a section. Returns a ref to attach to a container:
 *  - `[data-reveal]` descendants blur-fade up into place, staggered; headings
 *    (h1/h2 or `[data-split]`) resolve word by word instead.
 *  - `[data-parallax="<n>"]` descendants drift by n% as they pass through view.
 *
 * Reduced motion is respected via gsap.matchMedia — the reduce branch leaves
 * elements at their final, fully-visible state and skips parallax.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(options?: {
  y?: number;
  stagger?: number;
  start?: string;
  duration?: number;
}) {
  const ref = useRef<T>(null);
  const { y = 24, stagger = 0.08, start = "top 85%", duration = 0.9 } =
    options ?? {};

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const all = gsap.utils.toArray<HTMLElement>(
          root.querySelectorAll("[data-reveal]")
        );
        const headings = all.filter((el) => el.matches("h1, h2, [data-split]"));
        const targets = all.filter((el) => !headings.includes(el));

        const splits = headings.map((h) => revealWords(h, start));

        if (targets.length) {
          gsap.set(targets, { opacity: 0, y, filter: "blur(10px)" });
          ScrollTrigger.batch(targets, {
            start,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration,
                ease: "power3.out",
                stagger,
                overwrite: true,
                // a lingering filter would break backdrop-blur on glass children
                clearProps: "filter",
              }),
          });
        }

        const parallax = gsap.utils.toArray<HTMLElement>(
          root.querySelectorAll("[data-parallax]")
        );
        parallax.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax || "0");
          gsap.to(el, {
            yPercent: speed,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        return () => splits.forEach((s) => s.revert());
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const targets = root.querySelectorAll("[data-reveal]");
        gsap.set(targets, { opacity: 1, y: 0, filter: "none" });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return ref;
}
