import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/community";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bojonegoro.dev";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/tentang`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/event`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/showcase`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/anggota`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/jurnal`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/daftar`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const journalRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/jurnal/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...journalRoutes];
}
