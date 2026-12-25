import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/products", "/about", "/contact", "/faq", "/shipping", "/privacy"];
  return [
    ...staticPages.map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...products.map((p) => ({
      url: `${siteConfig.url}/products/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
