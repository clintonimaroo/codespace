import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
  ["", 1, "weekly"],
  ["/about-us", 0.9, "monthly"],
  ["/events", 0.9, "weekly"],
  ["/gallery", 0.7, "monthly"],
  ["/blog", 0.8, "weekly"],
  ["/donate", 0.8, "monthly"],
  ["/media", 0.6, "monthly"],
  ["/letter", 0.5, "yearly"],
  ["/contact-us", 0.6, "yearly"],
  ["/code-of-conduct", 0.4, "yearly"],
  ["/brand-guidelines", 0.4, "yearly"],
  ["/privacy-policy", 0.2, "yearly"],
];

async function blogPosts(): Promise<MetadataRoute.Sitemap> {
  try {
    const res = await fetch(`${process.env.BASE_URL}/api/blog?limit=1000&depth=0&sort=-createdAt`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.docs ?? [])
      .filter((b: { id?: string }) => b.id)
      .map((b: { id: string; updatedAt?: string; createdAt?: string }) => ({
        url: `${SITE_URL}/blog/${b.id}`,
        lastModified: new Date(b.updatedAt || b.createdAt || Date.now()),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const routes = pages.map(([path, priority, changeFrequency]) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority }));
  return [...routes, ...(await blogPosts())];
}
