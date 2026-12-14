import type { MetadataRoute } from "next";
import { CATEGORIES, TOOLS, getAllAlternativeTargets } from "@/data/tools";
import { SITE_CONFIG } from "@/config/affiliates";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const lastModified = "2026-12-14";

  const staticRoutes = ["", "/calculator", "/alternatives", "/submit", "/disclosure"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  const toolRoutes = TOOLS.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryRoutes = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const alternativeRoutes = getAllAlternativeTargets().map((alt) => ({
    url: `${baseUrl}/alternatives/${alt.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...toolRoutes, ...categoryRoutes, ...alternativeRoutes];
}
