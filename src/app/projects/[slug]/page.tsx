import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/project-card";
import {
  featuredProjects,
  getProjectBySlug,
  siteConfig,
} from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.seoDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.seoDescription,
      url: `${siteConfig.url}/projects/${project.slug}`,
      type: "article",
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteConfig.name}`,
      description: project.seoDescription,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = featuredProjects
    .filter((entry) => entry.slug !== project.slug)
    .slice(0, 3);

  const projectJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.seoDescription,
    codeRepository: project.repoUrl,
    programmingLanguage: project.stack[0],
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    url: `${siteConfig.url}/projects/${project.slug}`,
    keywords: project.stack.join(", "),
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json">{projectJsonLd}</script>

      <main className="px-4 pb-10 pt-4 text-[var(--ink)] md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <header className="hero-board overflow-hidden rounded-[2rem] border border-white/[0.10] p-6 text-white md:p-10 lg:p-12">
            <div className="space-y-8">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-white/[0.52]"
              >
                <Link href="/">Home</Link>
                <span aria-hidden>/</span>
                <Link href="/projects">Projects</Link>
                <span aria-hidden>/</span>
                <span className="text-white/[0.72]">{project.title}</span>
              </nav>

              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)] lg:items-end">
                <div className="space-y-5">
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/[0.52]">
                    {project.category} / {project.year}
                  </p>
                  <h1 className="max-w-[10ch] text-[clamp(3rem,8vw,6.6rem)] font-black uppercase leading-[0.9] tracking-[-0.08em]">
                    {project.title}
                  </h1>
                  <p className="max-w-[62ch] text-base leading-8 text-white/[0.76] md:text-lg">
                    {project.description}
                  </p>
                </div>

                <div className="grid gap-3">
                  <Link
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-[1.25rem] border border-white/[0.12] bg-white/[0.06] px-5 py-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/[0.12]"
                  >
                    <span>Open repository</span>
                    <span aria-hidden>↗</span>
                  </Link>
                  <Link
                    href="/projects"
                    className="flex items-center justify-between rounded-[1.25rem] border border-white/[0.12] bg-white/[0.06] px-5 py-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/[0.12]"
                  >
                    <span>More projects</span>
                    <span aria-hidden>↗</span>
                  </Link>
                </div>
              </div>
            </div>
          </header>

          <section className="grid gap-6 lg:grid-cols-3">
            <article className="card-shadow rounded-[1.6rem] border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
                Challenge
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {project.challenge}
              </p>
            </article>
            <article className="card-shadow rounded-[1.6rem] border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
                System
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {project.system}
              </p>
            </article>
            <article className="card-shadow rounded-[1.6rem] border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
                Why it matters
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {project.impact}
              </p>
            </article>
          </section>

          <section className="rounded-[2rem] border border-[var(--line)] bg-[rgba(255,250,242,0.82)] p-6 md:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
              <div className="space-y-4">
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--muted)]">
                  Project read
                </p>
                <h2 className="max-w-[12ch] text-[clamp(2.2rem,5vw,4.4rem)] font-black uppercase leading-[0.92] tracking-[-0.06em] text-[var(--ink)]">
                  What this build says.
                </h2>
                <p className="max-w-[58ch] text-base leading-8 text-[var(--muted)]">
                  {project.highlight}
                </p>
              </div>

              <div className="space-y-5">
                <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--muted)]">
                    Stack
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--line)] px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--muted)]">
                    Repository
                  </p>
                  <p className="mt-3 text-lg font-semibold text-[var(--ink)]">
                    {project.repo}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    Public code lives on GitHub and is linked directly from this
                    page for source inspection.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--muted)]">
                  More builds
                </p>
                <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.06em] text-[var(--ink)]">
                  Keep exploring
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-sm font-semibold text-[var(--ink)]"
              >
                Project archive ↗
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {relatedProjects.map((entry, index) => (
                <ProjectCard
                  key={entry.slug}
                  index={index}
                  project={entry}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
