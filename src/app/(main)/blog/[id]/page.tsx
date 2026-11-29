// Clinton Imaro was here on 29th November 2026.
import Container from "@/components/container";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import Link from "next/link";
import CopyLink from "@/components/Blog/CopyLink";
import { Avatar, Card, Frame, Pic, ShareLinks, Tags, authors, date, mono } from "@/components/Blog/parts";
import { BlogDoc } from "@/types";
import { LexicalRenderer } from "@/components/lexical-renderer";
import { Metadata, ResolvingMetadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

// Generate metadata for social sharing
export async function generateMetadata(
  props: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props.params;
  const blog = await getBlog(params.id);

  if (!blog) notFound();

  const previousImages = (await parent).openGraph?.images || [];
  const baseUrl = SITE_URL;

  // Generate keywords based on blog content
  const keywords = [
    "Code Space",
    "African Tech",
    "Tech Community",
    blog.title,
    ...(blog.tags || []),
    blog.category,
  ].filter(Boolean);

  return {
    title: `${blog.title} | Code Space Blog`,
    description: blog.excerpt || `Read "${blog.title}" on Code Space - Africa's Premier Gen Z Tech Community`,
    keywords: keywords,
    authors: blog.author?.name ? [{ name: blog.author.name, url: `${baseUrl}/team/${blog.author.username}` }] : undefined,
    openGraph: {
      title: blog.title,
      description: blog.excerpt || `Read "${blog.title}" on Code Space - Africa's Premier Gen Z Tech Community`,
      type: "article",
      publishedTime: blog.createdAt,
      modifiedTime: blog.updatedAt,
      authors: blog.author?.name ? [blog.author.name] : undefined,
      images: [
        blog.featuredImage?.url.startsWith('http')
          ? blog.featuredImage.url
          : `${baseUrl}${blog.featuredImage?.url}`,
        ...previousImages
      ].filter(Boolean),
      url: `${baseUrl}/blog/${blog.id}`,
      siteName: "Code Space Blog",
      locale: "en_US",
      tags: blog.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt || `Read "${blog.title}" on Code Space - Africa's Premier Gen Z Tech Community`,
      images: [
        blog.featuredImage?.url.startsWith('http')
          ? blog.featuredImage.url
          : `${baseUrl}${blog.featuredImage?.url}`
      ].filter(Boolean),
      creator: "@CodeSpaceHQ",
      site: "@CodeSpaceHQ",
    },
    alternates: {
      canonical: `${baseUrl}/blog/${blog.id}`,
    },
  };
}

const getOthers = unstable_cache(fetchOthers, ["blog-others"], { revalidate: 60, tags: ["blog"] });

async function fetchOthers(id: string): Promise<BlogDoc[]> {
  try {
    const payload = await getPayload({ config: configPromise });
    const { docs } = await payload.find({ collection: "blog", limit: 3, depth: 1, select: { content: false }, sort: "-createdAt", overrideAccess: false, where: { id: { not_equals: id } } });
    return docs as unknown as BlogDoc[];
  } catch {
    const res = await fetch(`${process.env.BASE_URL}/api/blog?limit=4&sort=-createdAt&where[id][not_equals]=${id}`, { next: { revalidate: 60 } });
    const data = await res.json();
    return (data.docs || []).slice(0, 3);
  }
}

const getBlog = cache(unstable_cache(async (id: string): Promise<BlogDoc | null> => {
  if (!id || id === "undefined") return null;
  try {
    const payload = await getPayload({ config: configPromise });
    const doc = await payload.findByID({ collection: "blog", id, overrideAccess: false, disableErrors: true });
    return (doc as unknown as BlogDoc) || null;
  } catch {
    const response = await fetch(`${process.env.BASE_URL}/api/blog/${id}`, { next: { revalidate: 60 } });
    if (!response.ok) return null;
    const data = await response.json();
    return data?.id ? data : null;
  }
}, ["blog-post"], { revalidate: 60, tags: ["blog"] }));

export default async function BlogPage(props: Props) {
  const params = await props.params;
  const blog = await getBlog(params.id);

  if (!blog) notFound();

  // Prepare sharing URLs
  const baseUrl = SITE_URL;
  const currentUrl = `${baseUrl}/blog/${params.id}`;
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(blog.title || "");
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  // Prepare JSON-LD structured data for blog post
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.featuredImage?.url,
    datePublished: blog.createdAt,
    author: blog.collaborators?.length ? [
      {
        "@type": "Person",
        name: blog.author.name,
      },
      ...blog.collaborators.map(collaborator => ({
        "@type": "Person",
        name: collaborator.name,
      }))
    ] : {
      "@type": "Person",
      name: blog.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "Code Space",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": currentUrl,
    },
    keywords: blog.tags?.join(", "),
  };

  const others = await getOthers(blog.id);

  return (
    <>
      <Script
        id="blog-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <style dangerouslySetInnerHTML={{ __html: ".cs-body .md\\:w-64{display:none}" }} />
      <article className="cs-body bg-white pb-12 md:pb-24">
        <Container className="pt-8 md:pt-12">
          <p className={`text-[11px] uppercase tracking-[0.06em] text-[#4B5266] ${mono.className}`}>{date(blog)}</p>
          <h1 className="mt-6 max-w-[1000px] text-[32px] sm:text-[40px] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0C0C21] md:text-[68px]">{blog.title}</h1>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[14px]">
              <Avatar b={blog} />
              <span className="font-semibold text-[#0C0C21]">{authors(blog)}</span>
            </div>
            <Tags b={blog} />
          </div>
          {blog.featuredImage && (
            <Frame b={blog} className="mt-6 px-5 py-7 md:px-20 md:py-16">
              <Pic src={blog.featuredImage.url} alt={blog.featuredImage.alt || blog.title} className="mx-auto aspect-[16/9] max-w-[900px] rotate-[-1.5deg] rounded-[6px]" sizes="1000px" priority />
            </Frame>
          )}
          <div className="mt-10 grid gap-10 md:mt-16 md:gap-12 lg:grid-cols-[220px_1fr]">
            <aside className="order-2 self-start lg:sticky lg:top-28 lg:order-1">
              <div className="text-[13px] font-semibold text-[#0C0C21]">Share</div>
              <div className="mt-3 flex items-center gap-2">
                <CopyLink url={currentUrl} />
                <ShareLinks x={twitterShareUrl} linkedin={linkedInShareUrl} />
              </div>
              {others.length > 0 && (
                <>
                  <div className="mt-8 border-t border-[#E6E6EE] pt-4 text-[13px] font-semibold text-[#0C0C21]">Read next</div>
                  {others.map((r) => (
                    <Link key={r.id} href={`/blog/${r.id}`} className="block border-t border-[#E6E6EE] py-4 text-[14px] leading-snug text-[#2B2F3A] first-of-type:border-t-0 hover:text-[#5B5AD1]">{r.title}</Link>
                  ))}
                </>
              )}
            </aside>
            <div className="order-1 max-w-[840px] lg:order-2 lg:pl-8">
              <div className="text-base leading-[1.7] md:text-[17px] text-[#2B2F3A]"><LexicalRenderer content={blog.content} /></div>
            </div>
          </div>
          {others.length > 0 && (
            <>
              <h2 className="mt-16 border-t border-[#E6E6EE] pt-10 text-[24px] md:mt-24 md:pt-12 font-semibold leading-none tracking-[-0.025em] text-[#0C0C21] md:text-[34px]">More stories</h2>
              <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-y-14 md:mt-10 lg:grid-cols-3">
                {others.map((r) => <Card key={r.id} b={r} />)}
              </div>
            </>
          )}
        </Container>
      </article>
    </>
  );
}
