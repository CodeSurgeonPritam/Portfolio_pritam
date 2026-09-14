import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Asterisk, Dot } from "lucide-react";
import ProjectMedia from "@/components/ui/ProjectMedia";
import { projects, slugify, profile, type Project } from "@/lib/data";

function findProject(slug: string): Project | undefined {
  return projects.find((p) => slugify(p.name) === slug);
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: slugify(p.name) }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = findProject(slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${profile.name}`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage(
  props: PageProps<"/projects/[slug]">
) {
  const { slug } = await props.params;
  const project = findProject(slug);
  if (!project) notFound();

  return (
    <section className="relative mx-auto max-w-5xl px-6 pb-28 pt-32 md:px-10 md:pb-40 md:pt-44">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft size={14} />
        All projects
      </Link>

      <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
            <Dot size={16} className="-mx-1.5" />
            {project.status}
          </span>
          <h1 className="mt-4 font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-fg sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted">
            {project.meta}
          </p>
        </div>

        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-accent-fg transition-transform hover:scale-[1.03]"
          >
            Visit live
            <ArrowUpRight size={15} />
          </a>
        )}
      </div>

      <p className="mt-8 max-w-2xl text-base leading-relaxed text-fg/80 md:text-lg">
        {project.summary}
      </p>

      {/* media — desktop hero, mobile screenshot alongside when set */}
      <div className="mt-10 flex flex-col gap-6 sm:flex-row">
        <div className="glass relative aspect-[16/9] w-full overflow-hidden rounded-3xl sm:flex-1">
          <ProjectMedia project={project} />
        </div>
        {project.images?.mobile && (
          <div className="relative mx-auto h-[26rem] w-full max-w-[220px] shrink-0 overflow-hidden rounded-[2rem] border-[6px] border-surface-2 bg-surface-2 shadow-xl sm:mx-0 sm:w-[220px]">
            <Image
              src={project.images.mobile}
              alt={`${project.name} — mobile UI`}
              fill
              sizes="220px"
              className="object-cover object-top"
            />
          </div>
        )}
      </div>

      <ul className="mt-12 space-y-4">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-sm leading-relaxed md:text-base">
            <Asterisk size={16} className="mt-0.5 shrink-0 text-white" />
            <span className="text-muted">{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg/70"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
