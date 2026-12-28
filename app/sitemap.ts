import type { MetadataRoute } from "next";

const siteUrl = "https://www.zeyviondigital.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/privacy-policy",
    "/terms-of-service",
    "/refund-policy",
    "/portfolio",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
  }));
}
