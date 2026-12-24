"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SpotlightButton from "@/components/ui/SpotlightButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile, socials } from "@/lib/data";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Email: Mail,
};

/** Fade's closing call to action: label, heading, one button, socials and email. */
export default function Contact() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="contact"
      ref={ref}
      className="relative scroll-mt-20 overflow-hidden px-6 py-28 text-center md:px-10 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[56rem] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full [background:radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_62%)]"
      />

      <div className="relative mx-auto max-w-2xl">
        <div data-reveal className="flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-white/30" />
          <span className="serif-italic text-base text-muted">Reach out anytime</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-white/30" />
        </div>
        <h2
          data-reveal
          className="mt-6 font-display text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-fg md:text-[2.75rem]"
        >
          Let&apos;s build something <em className="serif-italic">together</em>
        </h2>
        <p data-reveal className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
          I&apos;m open to full-stack roles and freelance projects — or just a
          good conversation about one. Drop a line and I&apos;ll get back to you.
        </p>

        <div data-reveal className="mt-9 flex justify-center">
          <SpotlightButton
            href={`mailto:${profile.email}`}
            className="btn-glow rounded-full bg-black px-6 py-3 text-sm font-medium text-fg ring-1 ring-white/15 transition duration-300 hover:ring-white/30"
          >
            <ArrowUpRight size={15} />
            Contact me
          </SpotlightButton>
        </div>

        <div data-reveal className="mt-10 flex items-center justify-center gap-5 text-muted">
          {socials.map((s, i) => {
            const Icon = SOCIAL_ICONS[s.label] ?? Mail;
            return (
              <span key={s.label} className="flex items-center gap-5">
                {i > 0 && <span className="h-4 w-px bg-white/10" />}
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="transition-colors hover:text-fg"
                >
                  <Icon size={18} />
                </a>
              </span>
            );
          })}
        </div>

        <div data-reveal className="mt-8 flex flex-col items-center gap-2 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="text-fg/85 underline decoration-white/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-white/60"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
          >
            <Phone size={13} />
            {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
