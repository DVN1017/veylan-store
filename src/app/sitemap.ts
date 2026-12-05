import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://veylan-store.vercel.app";
  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/boutique`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/a-propos`, changeFrequency: "monthly", priority: 0.5 },
  ];
  return [...pages, ...products.map((product) => ({
    url: `${siteUrl}/produits/${product.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))];
}
