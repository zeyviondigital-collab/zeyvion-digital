import type { MetadataRoute } from "next";

const siteUrl = "https://www.zeyviondigital.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/privacy-policy",
    "/terms-of-service",
    "/refund-policy",
    "/demos/real-estate",
    "/demos/ecommerce",
    "/demos/saas-dashboard",
    "/demos/ai-automation",
    "/demos/brand-identity",
    "/portfolio",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
  }));
}
