import type { Metadata } from "next";
import Link from "next/link";

import { ProjectCard } from "@/components/project-card";
import { featuredProjects, siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: siteConfig.projectsDescription,
  alternates: {
    canonical: "/projects",
  },
};

const collectionJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `${siteConfig.name} Projects`,
  description: siteConfig.projectsDescription,
  url: `${siteConfig.url}/projects`,
}).replace(/</g, "\\u003c");

export default function ProjectsPage() {
  return (
    <>
      <script type="application/ld+json">{collectionJsonLd}</script>

      <main className="px-4 pb-10 pt-4 text-[var(--ink)] md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <header className="hero-board overflow-hidden rounded-[2rem] border border-white/[0.10] p-6 text-white md:p-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:items-end">
              <div className="space-y-5">
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/[0.52]">
                  Project archive
                </p>
                <h1 className="max-w-[10ch] text-[clamp(3rem,8vw,6.2rem)] font-black uppercase leading-[0.9] tracking-[-0.08em]">
                  Crawlable case studies for the work.
                </h1>
                <p className="max-w-[62ch] text-base leading-8 text-white/[0.74] md:text-lg">
                  SEO gets stronger when the work has its own URLs, its own copy,
                  and its own metadata. This archive turns the featured builds
                  into static project pages instead of leaving them trapped on a
                  single homepage.
                </p>
              </div>

              <div className="grid gap-3">
                <Link
                  href="/"
                  className="flex items-center justify-between rounded-[1.25rem] border border-white/[0.12] bg-white/[0.06] px-5 py-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/[0.12]"
                >
                  <span>Back to portfolio</span>
                  <span aria-hidden>↗</span>
                </Link>
                <Link
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[1.25rem] border border-white/[0.12] bg-white/[0.06] px-5 py-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/[0.12]"
                >
                  <span>GitHub profile</span>
                  <span aria-hidden>↗</span>
                </Link>
              </div>
            </div>
          </header>

          <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                index={index}
                project={project}
              />
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
