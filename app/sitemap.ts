import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

// URLs end in "/" to match the trailing-slash static export.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/testimonials/"), changeFrequency: "monthly", priority: 0.6 },
    ...(posts.length
      ? [
          { url: absoluteUrl("/blog/"), changeFrequency: "weekly" as const, priority: 0.7 },
          ...posts.map(post => ({
            url: absoluteUrl(`/blog/${post.slug}/`),
            lastModified: post.publishedAt,
            changeFrequency: "yearly" as const,
            priority: 0.6,
          })),
        ]
      : []),
  ];
}
