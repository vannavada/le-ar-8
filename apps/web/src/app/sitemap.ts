import type { MetadataRoute } from "next";
import { prisma } from "@content-platform/database";
import { HUB_ROUTES } from "@/lib/hub-utils";
import { CALCULATOR_SLUGS, STATIC_ROUTES } from "@/lib/seo-routes";
import { SITE_URL } from "@/lib/site";

// Regenerate at most hourly so newly published articles show up without a deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));

  const calculatorEntries: MetadataRoute.Sitemap = CALCULATOR_SLUGS.map((slug) => ({
    url: `${SITE_URL}/finance-hub/tools/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  let articleEntries: MetadataRoute.Sitemap = [];
  try {
    const articles = await prisma.article.findMany({
      where: { published: true },
      select: { hub: true, slug: true, updatedAt: true },
      orderBy: { publishedAt: "desc" },
    });
    articleEntries = articles.map((a) => ({
      url: `${SITE_URL}/${HUB_ROUTES[a.hub]}/${a.slug}`,
      lastModified: a.updatedAt,
      changeFrequency: "monthly",
      priority: 0.9,
    }));
  } catch (err) {
    // If the DB is unreachable (e.g. at build time), still serve the static
    // part of the sitemap instead of failing the route.
    console.error("[sitemap] could not load articles:", err);
  }

  return [...staticEntries, ...calculatorEntries, ...articleEntries];
}
