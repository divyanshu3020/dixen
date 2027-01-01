import type { MetadataRoute } from "next";
import { experiences, projects } from "@/data/portfolio";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const experienceRoutes: MetadataRoute.Sitemap = experiences.map((exp) => ({
    url: `${SITE.url}/experience/${exp.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE.url}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...experienceRoutes,
    ...projectRoutes,
  ];
}
