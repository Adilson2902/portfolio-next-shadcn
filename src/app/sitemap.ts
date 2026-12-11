import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { projects } from "@/lib/portfolio";
import { toCanonicalUrl } from "@/lib/seo";
import { services } from "@/lib/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestUpdate = new Date("2026-12-11");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: toCanonicalUrl("/"),
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: toCanonicalUrl("/curriculo"),
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: toCanonicalUrl("/projetos"),
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: toCanonicalUrl("/servicos"),
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: toCanonicalUrl("/blog"),
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: toCanonicalUrl(`/servicos/${service.slug}`),
    lastModified: latestUpdate,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: toCanonicalUrl(`/projetos/${project.slug}`),
    lastModified: latestUpdate,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: toCanonicalUrl(`/blog/${article.slug}`),
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...serviceRoutes,
    ...articleRoutes,
  ];
}
