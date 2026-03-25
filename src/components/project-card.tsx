import Link from "next/link";

import type { FeaturedProject } from "@/data/portfolio";

const accents = [
  "bg-[var(--signal)]",
  "bg-[var(--orange)]",
  "bg-[var(--blueprint)]",
] as const;

export function ProjectCard({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  return (
    <article className="card-shadow group relative flex h-full flex-col gap-6 overflow-hidden rounded-[1.6rem] border border-[var(--line)] bg-[var(--surface)] p-6 transition-transform duration-300 ease-out hover:-translate-y-1.5">
      <div
        className={`absolute inset-x-0 top-0 h-1 ${accents[index % accents.length]}`}
      />

      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
            {project.category}
          </p>
          <h3 className="text-3xl font-black uppercase leading-[0.94] tracking-[-0.06em] text-[var(--ink)]">
            <Link
              href={`/projects/${project.slug}`}
              className="underline decoration-transparent transition-colors duration-200 hover:text-[var(--signal-deep)] hover:decoration-transparent"
            >
              {project.title}
            </Link>
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-[var(--line)] px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
          {project.year}
        </span>
      </div>

      <p className="text-sm leading-7 text-[var(--muted)]">
        {project.description}
      </p>

      <p className="text-sm font-semibold leading-7 text-[var(--ink)]">
        {project.highlight}
      </p>

      <ul className="flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li
            key={item}
            className="rounded-full border border-[var(--line)] px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink)]"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
        <span className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
          {project.repo}
        </span>
        <div className="flex items-center gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-semibold text-[var(--ink)] transition-transform duration-300 ease-out hover:translate-x-1"
          >
            Case study ↗
          </Link>
          <Link
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)]"
          >
            Repo ↗
          </Link>
        </div>
      </div>
    </article>
  );
}
