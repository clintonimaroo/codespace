// Created by Clinton Imaro on 28th November 2026.
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";
import configPromise from "@payload-config";

export type LatestPost = { id: string; title: string; image?: string; alt?: string } | null;

export const getLatestPost = unstable_cache(
  async (): Promise<LatestPost> => {
    try {
      const payload = await getPayload({ config: configPromise });
      const { docs } = await payload.find({ collection: "blog", limit: 1, depth: 1, select: { title: true, featuredImage: true }, sort: "-createdAt", overrideAccess: false });
      const post = docs[0] as { id: string | number; title: string; featuredImage?: { url?: string; alt?: string } } | undefined;
      if (!post) return null;
      return { id: String(post.id), title: post.title, image: post.featuredImage?.url || undefined, alt: post.featuredImage?.alt || undefined };
    } catch {
      return null;
    }
  },
  ["latest-blog-post"],
  { revalidate: 300 }
);
