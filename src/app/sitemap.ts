import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Trailing slashes match `trailingSlash: true` in next.config.ts so zero sitemap URLs redirect.
  const routes = [
    "/",
    "/pricing/",
    "/about/",
    "/contact/",
    "/terms/",
    "/privacy/",
    "/refund-policy/",
    "/shipping-policy/",
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: now,
    changeFrequency: route === "/" || route === "/pricing/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/pricing/" ? 0.9 : 0.7,
  }));
}
