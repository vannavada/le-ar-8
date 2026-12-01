import type { MetadataRoute } from "next";
import { DISALLOWED_PATHS } from "@/lib/seo-routes";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Only the production deployment should be indexed; Vercel previews stay out.
  const isProduction =
    process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production";

  if (!isProduction) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/", disallow: DISALLOWED_PATHS }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
