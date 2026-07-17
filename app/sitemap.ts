import type { MetadataRoute } from "next";
import { collections, products } from "@/lib/site-data";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/collections", "/world", "/visit"];
  return [
    ...staticRoutes.map((route) => ({ url: `${siteConfig.url}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "weekly" as const : "monthly" as const, priority: route === "" ? 1 : 0.8 })),
    ...collections.map(({ slug }) => ({ url: `${siteConfig.url}/collections/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...products.map(({ slug }) => ({ url: `${siteConfig.url}/pieces/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
