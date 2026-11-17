import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllPosts } from "@/lib/data/posts";
import { getAllProjects } from "@/lib/data/projects";
import { resolveImage } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([getAllPosts(), getAllProjects()]);
  const latest = [...posts.map((p) => p.updated_at || p.created_at), ...projects.map((p) => p.updated_at || p.created_at)]
    .filter(Boolean).sort().pop();
  const now = latest ? new Date(latest) : new Date();
  const abs = (p: string) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);

  const fixed: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1, images: [abs("/brand/vijay-portrait.webp")] },
    { url: `${SITE_URL}/p/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/p/hire`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/blogs`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/p/about`, changeFrequency: "monthly", priority: 0.8, images: [abs("/brand/vijay-photo.webp")] },
    { url: `${SITE_URL}/p/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/p/skills`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/resume`, changeFrequency: "monthly", priority: 0.6 },
  ];
  return [
    ...fixed,
    ...projects.map((p) => ({
      url: `${SITE_URL}/p/projects/${p.slug}`,
      lastModified: new Date(p.updated_at || p.created_at || now),
      changeFrequency: "monthly" as const,
      priority: p.featured ? 0.8 : 0.7,
      images: (p.thumbnail || []).map(resolveImage).filter(Boolean).map((s) => abs(s!)),
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blogs/${p.slug}`,
      lastModified: new Date(p.updated_at || p.created_at || now),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
