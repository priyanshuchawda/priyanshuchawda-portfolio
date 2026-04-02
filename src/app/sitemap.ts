import type { MetadataRoute } from "next";

import { featuredProjects, siteConfig } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(siteConfig.snapshotDate),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/projects`,
      lastModified: new Date(siteConfig.snapshotDate),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...featuredProjects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      lastModified: new Date(siteConfig.snapshotDate),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
