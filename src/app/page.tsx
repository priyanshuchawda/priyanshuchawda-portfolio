import type { Metadata } from "next";
import Link from "next/link";

import { ActivityChart } from "@/components/activity-chart";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects, siteConfig } from "@/data/portfolio";

function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-4">
      <p className="text-xs font-medium uppercase tracking-[0.32em] text-[var(--muted)]">
        {index}
      </p>
      <h2 className="max-w-[12ch] text-[clamp(2rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.06em] text-[var(--ink)]">
        {title}
      </h2>
      <p className="max-w-[62ch] text-base leading-8 text-[var(--muted)] md:text-lg">
        {description}
      </p>
    </div>
  );
}

const navItems = [
  { href: "#builds", label: "Builds" },
  { href: "#rhythm", label: "Rhythm" },
  { href: "#operating-system", label: "Operating system" },
  { href: "#contact", label: "Contact" },
] as const;

const primaryLinks = [
  { href: siteConfig.github, label: "GitHub" },
  { href: siteConfig.linkedin, label: "LinkedIn" },
  { href: siteConfig.website, label: "Website" },
] as const;

export const metadata: Metadata = {
  title: "Portfolio",
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  alternateName: siteConfig.githubHandle,
  description: siteConfig.description,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.website],
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: siteConfig.company,
  },
  knowsAbout: siteConfig.focusAreas,
}).replace(/</g, "\\u003c");

const signalCells = siteConfig.activity.flatMap((entry, monthIndex) => {
  const levels =
    entry.total >= 300
      ? [4, 4, 3, 4]
      : entry.total >= 150
        ? [3, 2, 3, 2]
        : entry.total >= 80
          ? [2, 2, 1, 2]
          : entry.total >= 30
            ? [1, 1, 0, 1]
            : [0, 1, 0, 0];

  return levels.map((level, levelIndex) => ({
    id: `${entry.label}-${levelIndex}`,
    level,
    delay: `${(monthIndex * 45 + levelIndex * 80) % 900}ms`,
  }));
});

const levelStyles = [
  "bg-white/[0.08]",
  "bg-[#1b6e36]",
  "bg-[var(--signal-deep)]",
  "bg-[var(--signal)]",
  "bg-[#8cffb2]",
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
      >
        {personJsonLd}
      </script>

      <main
        id="content"
        className="pb-10 text-[var(--ink)]"
      >
        <header className="sticky top-0 z-50 px-4 pt-4 md:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-black/10 bg-[rgba(255,250,242,0.82)] px-4 py-3 backdrop-blur-xl">
            <Link
              href="#top"
              className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ink)]"
            >
              Priyanshu Chawda
            </Link>
            <nav aria-label="Primary">
              <ul className="hidden items-center gap-5 md:flex">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        <section
          id="top"
          className="px-4 pt-4 md:px-6 lg:px-8"
        >
          <div className="hero-board reveal mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/[0.10] p-6 text-white md:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,420px)] lg:items-end">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.15] bg-white/[0.06] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.28em] text-white/[0.68]">
                  Full-stack developer
                  <span className="h-1 w-1 rounded-full bg-[var(--signal)]" />
                  Open-source contributor
                </div>

                <div className="space-y-5">
                  <p className="text-sm uppercase tracking-[0.32em] text-white/[0.54]">
                    {siteConfig.name} / {siteConfig.pronouns}
                  </p>
                  <h1 className="max-w-[10ch] text-[clamp(3.6rem,11vw,8.6rem)] font-black uppercase leading-[0.88] tracking-[-0.08em]">
                    <span className="block">Priyanshu</span>
                    <span className="block text-[var(--signal)]">Chawda</span>
                  </h1>
                  <p className="max-w-[14ch] text-xl font-semibold uppercase tracking-[0.12em] text-white/[0.74] md:text-2xl">
                    Build signals into products.
                  </p>
                </div>

                <p className="max-w-[60ch] text-base leading-8 text-white/[0.78] md:text-lg">
                  {siteConfig.headline}
                </p>

                <div className="flex flex-wrap gap-3">
                  {primaryLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.08] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.30] hover:bg-white/[0.14]"
                    >
                      {link.label}
                      <span aria-hidden>↗</span>
                    </Link>
                  ))}
                </div>

                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/[0.56]">
                  <li>{siteConfig.location}</li>
                  <li>{siteConfig.company}</li>
                  <li>GitHub snapshot: {siteConfig.snapshotLabel}</li>
                </ul>
              </div>

              <div className="space-y-4">
                <div className="rounded-[1.75rem] border border-white/[0.12] bg-black/[0.26] p-6 backdrop-blur-sm">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/[0.52]">
                      Signal board
                    </p>
                    <span className="rounded-full border border-white/[0.12] px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-white/[0.52]">
                      Live profile
                    </span>
                  </div>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                    {siteConfig.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-[1.2rem] border border-white/[0.10] bg-white/[0.06] p-4"
                      >
                        <p className="text-[11px] uppercase tracking-[0.24em] text-white/[0.46]">
                          {metric.label}
                        </p>
                        <p className="mt-3 text-3xl font-black tracking-[-0.06em] text-white">
                          {metric.value}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-white/[0.58]">
                          {metric.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-white/[0.12] bg-white/[0.06] p-6">
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/[0.52]">
                    Current lanes
                  </p>
                  <ul className="mt-4 space-y-3">
                    {siteConfig.currentLanes.map((lane) => (
                      <li
                        key={lane.title}
                        className="flex items-start gap-3"
                      >
                        <span className="signal-dot mt-2 h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {lane.title}
                          </p>
                          <p className="text-sm leading-6 text-white/[0.56]">
                            {lane.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 grid grid-cols-4 gap-2 rounded-[1.2rem] border border-white/[0.10] bg-black/[0.20] p-3">
                    {signalCells.map((cell) => (
                      <div
                        key={cell.id}
                        className={`signal-dot aspect-square rounded-[0.42rem] ${levelStyles[cell.level]}`}
                        style={{ animationDelay: cell.delay }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="focus-heading"
          className="px-4 pt-8 md:px-6 lg:px-8"
        >
          <div className="paper-grid reveal mx-auto max-w-7xl rounded-[2rem] border border-[var(--line)] bg-[rgba(255,250,242,0.78)] p-6 md:p-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-start">
              <div>
                <p
                  id="focus-heading"
                  className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--muted)]"
                >
                  The short version
                </p>
                <p className="mt-4 max-w-[62ch] text-lg leading-8 text-[var(--ink)]">
                  {siteConfig.summary}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {siteConfig.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="rounded-[1.1rem] border border-[var(--line)] bg-white/[0.78] px-4 py-4 text-sm font-semibold text-[var(--ink)]"
                  >
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="builds"
          className="px-4 pt-14 md:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl space-y-10">
            <SectionHeading
              index="01"
              title="Selected Builds"
              description="A mix of AI products, developer tooling, automation systems, and low-level experiments. The goal is not staying in one lane. The goal is being dangerous across the stack."
            />

            <div className="flex justify-end">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition-transform duration-300 ease-out hover:-translate-y-0.5"
              >
                Open project archive
                <span aria-hidden>↗</span>
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={project.repo}
                  index={index}
                  project={project}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="rhythm"
          className="px-4 pt-14 md:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-[var(--line)] bg-[rgba(255,250,242,0.86)] p-6 md:p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="space-y-8">
                <SectionHeading
                  index="02"
                  title="Contribution Rhythm"
                  description={`GitHub activity snapshot captured on ${siteConfig.snapshotLabel}. Instead of a fake “busy developer” section, this uses the actual pace of work: slow months, hard spikes, then another run.`}
                />

                <div className="grid gap-4">
                  {siteConfig.peakBursts.map((burst) => (
                    <div
                      key={burst.date}
                      className="rounded-[1.3rem] border border-[var(--line)] bg-[var(--surface)] p-5"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="text-4xl font-black tracking-[-0.06em] text-[var(--ink)]">
                          {burst.total}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">
                          peak day
                        </p>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                        {burst.label}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                        {burst.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <ActivityChart items={siteConfig.activity} />
                <p className="text-sm leading-7 text-[var(--muted)]">
                  Total contributions in the captured 12-month GitHub window:
                  {" "}
                  <span className="font-semibold text-[var(--ink)]">
                    {siteConfig.metrics[0].value}
                  </span>
                  . Highest monthly push in this snapshot:
                  {" "}
                  <span className="font-semibold text-[var(--ink)]">
                    March 2026 with 677 contributions
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="operating-system"
          className="px-4 pt-14 md:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl space-y-10">
            <SectionHeading
              index="03"
              title="Operating System"
              description="The patterns behind the work: how I build, what I optimize for, and the stacks I keep reaching for when a project gets real."
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {siteConfig.principles.map((principle, index) => (
                <article
                  key={principle.title}
                  className="card-shadow rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-6"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 text-2xl font-black uppercase tracking-[-0.05em] text-[var(--ink)]">
                    {principle.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {principle.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {siteConfig.toolbox.map((bucket) => (
                <article
                  key={bucket.title}
                  className="rounded-[1.6rem] border border-[var(--line)] bg-[rgba(255,250,242,0.82)] p-6"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
                    {bucket.title}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {bucket.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--line)] bg-white px-3 py-2 text-sm font-medium text-[var(--ink)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="px-4 pb-6 pt-14 md:px-6 lg:px-8"
        >
          <div className="hero-board mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/[0.10] p-6 text-white md:p-10">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:items-end">
              <div className="space-y-5">
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/[0.52]">
                  04 / Find me
                </p>
                <h2 className="max-w-[11ch] text-[clamp(2.4rem,6vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.07em]">
                  Let’s build something worth shipping.
                </h2>
                <p className="max-w-[56ch] text-base leading-8 text-white/[0.74] md:text-lg">
                  GitHub for the work, LinkedIn for the conversation, and my site
                  for everything else. If the problem touches AI, product
                  engineering, automation, or developer tooling, I’m interested.
                </p>
              </div>

              <div className="grid gap-3">
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex cursor-pointer items-center justify-between rounded-[1.25rem] border border-white/[0.12] bg-white/[0.06] px-5 py-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/[0.12]"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden>↗</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-white/[0.10] pt-5 text-sm text-white/[0.54]">
              Built with Next.js 16.2.1, React 19.2.4, and a GitHub profile
              snapshot from {siteConfig.snapshotLabel}.
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
