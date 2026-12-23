import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/calculator/",
    "/gear/",
    "/guides/",
    "/affiliate-disclosure/",
    "/privacy-policy/",
    "/terms-of-service/",
    "/legal-notice/",
    "/contact/",
    "/carlos-eden-lingan-borja/",
  ].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1.0 : 0.8,
  }));

  const articles = getAllArticles().map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: new Date(a.updatedAt || "2026-12-09"),
    changeFrequency: "monthly" as const,
    priority: a.type === "transactional" ? 0.85 : 0.75,
  }));

  return [...staticPages, ...articles];
}
