import type { MetadataRoute } from "next";
import { getConfiguredSiteUrl } from "@/config/site";
import { projectCaseStudies } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseOrigin = getConfiguredSiteUrl().origin;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseOrigin}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseOrigin}/projects/`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projectCaseStudies.map((project) => ({
    url: `${baseOrigin}/projects/${project.slug}/`,
    changeFrequency: "monthly",
    priority: project.depth === "detailed" ? 0.8 : 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
