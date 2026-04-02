import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/portfolio";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Priyanshu",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f3ede1",
    theme_color: "#12110f",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
