"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SpotlightButton from "@/components/ui/SpotlightButton";
import { profile, projects } from "@/lib/data";

const productNames = projects.map((p) => p.name);
const productList = `${productNames.slice(0, -1).join(", ")} and ${productNames.at(-1)}`;

/** Fade-style about: framed image left; proof line, heading and story right. */
export default function About() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="relative mx-auto max-w-7xl scroll-mt-20 px-6 py-28 md:px-10 md:py-36"
    >
      <div className="grid items-center gap-14 md:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* left — label + framed image */}
        <div data-reveal className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-white/30" />
            <span className="serif-italic text-base text-muted">
              About me · {profile.firstName}
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-white/30" />
          </div>

          <div className="relative -rotate-3 rounded-[2rem] border border-white/10 bg-[#0c0c0e] p-2 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/hero-bg.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 90vw, 28rem"
                className="object-cover object-[62%_50%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-sm font-medium text-fg">{profile.name}</p>
                  <p className="text-xs text-muted">{profile.role}</p>
                </div>
                <span className="flex items-center gap-1.5 text-xs text-fg/70">
                  <MapPin size={12} />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* right — proof, heading, story */}
        <div>
          <p data-reveal className="flex items-center gap-2.5 text-[13px] text-muted">
            <span className="flex items-center gap-1.5 text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            5,000+ users · 5+ products in production
          </p>
          <h2
            data-reveal
            className="mt-5 font-display text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-fg md:text-[2.75rem]"
          >
            Full-stack, <em className="serif-italic">end to end</em>
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            {profile.intro}
          </p>
          <p data-reveal className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Today that means building my own products — {productList} — live on
            the web and Google Play, on top of 1+ year shipping Shopify-integrated
            tooling at a US startup.
          </p>

          <div data-reveal className="mt-10">
            <SpotlightButton
              href={profile.resumeUrl}
              target="_blank"
              className="btn-glow rounded-full bg-black px-5 py-3 text-sm font-medium text-fg ring-1 ring-white/15 transition duration-300 hover:ring-white/30"
            >
              Read résumé
              <ArrowUpRight size={15} />
            </SpotlightButton>
          </div>
        </div>
      </div>
    </section>
  );
}
