"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { revealWords } from "@/hooks/useScrollReveal";

gsap.registerPlugin(useGSAP);

type Props = {
  overline?: string;
  /** Full title (fallback). Prefer `lead` + `accent` for the serif-italic look. */
  title?: string;
  /** Sans portion of the title, e.g. "Things I've". */
  lead?: string;
  /** Serif-italic accent word(s), e.g. "shipped". */
  accent?: string;
  align?: "left" | "center";
  className?: string;
};

/**
 * Heading reveal: the overline blur-fades in, then the title resolves word by
 * word out of a soft blur as it scrolls into view.
 */
export default function SectionHeading({
  overline,
  title,
  lead,
  accent,
  align = "left",
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const overlineEl = ref.current?.querySelector("[data-overline]");

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (overlineEl)
          gsap.from(overlineEl, {
            opacity: 0,
            y: 10,
            filter: "blur(8px)",
            duration: 0.7,
            ease: "power3.out",
            clearProps: "filter",
            scrollTrigger: { trigger: ref.current, start: "top 85%" },
          });
        const split = titleRef.current ? revealWords(titleRef.current) : null;
        return () => split?.revert();
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={`${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      {overline && (
        <div
          data-overline
          className={`mb-5 flex items-center gap-3 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/30" />
          <span className="serif-italic text-base text-muted">{overline}</span>
          {align === "center" && (
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-white/30" />
          )}
        </div>
      )}
      <h2
        ref={titleRef}
        className="font-display text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-fg md:text-[2.75rem]"
      >
        {accent ? (
          <>
            {lead}{lead ? " " : ""}
            <em className="serif-italic">{accent}</em>
          </>
        ) : (
          title
        )}
      </h2>
    </div>
  );
}
