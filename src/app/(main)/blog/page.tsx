// Clinton Imaro was here on 29th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { getPayload } from "payload";
import { unstable_cache } from "next/cache";
import configPromise from "@payload-config";
import BrandsSection from "@/components/brands-section";
import Container from "@/components/container";
import { BlogsAPIResponse } from "@/types";
import { Card, Frame, FrameNote, Hero, Pic, Tags, authors, categories, date } from "@/components/Blog/parts";

export const metadata: Metadata = pageMeta("/blog", "Blog", "Stories, guides and updates from Code Space, the Gen Z tech community in Africa.");

const getBlogs = unstable_cache(fetchBlogs, ["blog-list"], { revalidate: 60, tags: ["blog"] });

async function fetchBlogs(page: number, limit: number, category?: string): Promise<BlogsAPIResponse> {
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({ collection: "blog", page, limit, depth: 1, select: { content: false }, sort: "-createdAt", overrideAccess: false, where: category ? { category: { equals: category } } : undefined });
    return result as unknown as BlogsAPIResponse;
  } catch {
    const params = new URLSearchParams({ page: String(page), limit: String(limit), sort: "-createdAt" });
    if (category) params.set("where[category][equals]", category);
    const response = await fetch(`${process.env.BASE_URL}/api/blog?${params}`, { next: { revalidate: 60 } });
    return response.json();
  }
}

type Props = {
  searchParams?: Promise<{ page?: string; category?: string }>;
};

export default async function BlogPage(props: Props) {
  const searchParams = await props.searchParams;
  const currentPage = Number(searchParams?.page) || 1;
  const category = categories.find((c) => c.key === searchParams?.category)?.key;
  const blogs = await getBlogs(currentPage, 10, category);
  const docs = blogs.docs || [];
  const lead = currentPage === 1 ? docs.find((b) => b.isFeatured) || docs[0] : undefined;
  const rest = docs.filter((b) => b.id !== lead?.id);
  const side = lead ? rest.slice(0, 2) : [];
  const grid = docs;
  const href = (p: number) => `/blog?${new URLSearchParams({ ...(category ? { category } : {}), ...(p > 1 ? { page: String(p) } : {}) })}`;

  return (
    <div className="bg-white text-[#0C0C21]">
      <Hero />
      <Container className="pb-16 pt-8 md:pb-24 md:pt-10">
        <nav className="-mx-7 mb-6 flex gap-x-6 overflow-x-auto whitespace-nowrap px-7 text-[13px] text-[#6B7385] sm:mx-0 sm:flex-wrap sm:gap-y-2 sm:px-0">
          {[{ key: undefined, label: "All" }, ...categories].map((c) => (
            <Link key={c.label} href={c.key ? `/blog?category=${c.key}` : "/blog"} className={category === c.key ? "font-medium text-[#0C0C21]" : "hover:text-[#0C0C21]"}>{c.label}</Link>
          ))}
        </nav>

        {docs.length === 0 && (
          <div className="rounded-[4px] bg-[#F6F6FB] px-6 py-20 text-center">
            <p className="text-[18px] font-semibold">No stories here yet</p>
            <p className="mt-2 text-[14px] text-[#6B7385]">Check back soon, or browse <Link href="/blog" className="text-[#5B5AD1]">all stories</Link>.</p>
          </div>
        )}

        {lead && (
          <>
            <Link href={`/blog/${lead.id}`} className="block">
              <Frame b={lead} className="px-5 py-7 md:px-16 md:py-16">
                <div className="relative mx-auto max-w-[820px] rotate-[-2deg]">
                  <Pic src={lead.featuredImage?.url} alt={lead.featuredImage?.alt || lead.title} className="aspect-[16/9] rounded-[6px] ring-2 ring-white/80" sizes="900px" priority />
                  {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-left-1.5 -bottom-1.5", "-right-1.5 -bottom-1.5"].map((c) => (
                    <span key={c} className={`absolute size-3 bg-white ${c}`} />
                  ))}
                </div>
                <div className="absolute bottom-10 right-16 hidden md:block">
                  <FrameNote b={lead} />
                </div>
              </Frame>
            </Link>
            <div className={`mt-6 grid gap-12 md:mt-10 md:gap-16 ${side.length ? "md:grid-cols-[1.05fr_1fr]" : ""}`}>
              <Link href={`/blog/${lead.id}`} className="group block">
                <h2 className="text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] group-hover:text-[#5B5AD1] sm:text-[40px] sm:leading-[1.02] md:text-[60px]">{lead.title}</h2>
                <p className="mt-5 text-[14px] text-[#6B7385]">{date(lead)}</p>
                <p className="mt-4 text-[14px] font-medium">By {authors(lead)}</p>
                {lead.excerpt && <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#5B6478]">{lead.excerpt}</p>}
                <div className="mt-6"><Tags b={lead} /></div>
              </Link>
              {side.length > 0 && (
                <div className="grid gap-10 sm:grid-cols-2 sm:gap-6">
                  {side.map((b) => <Card key={b.id} b={b} />)}
                </div>
              )}
            </div>
          </>
        )}

        {grid.length > 0 && (
          <>
            {lead && <h2 className="mt-16 text-[24px] font-semibold leading-none tracking-[-0.025em] md:mt-24 md:text-[34px]">From the community</h2>}
            <div className={`grid gap-x-6 gap-y-10 sm:gap-y-14 sm:grid-cols-2 lg:grid-cols-3 ${lead ? "mt-10" : "mt-4"}`}>
              {grid.map((b) => <Card key={b.id} b={b} />)}
            </div>
          </>
        )}

        {blogs.totalPages > 1 && (
          <div className="mt-20 flex items-center justify-between border-t border-[#EEEEF3] pt-8 text-[14px]">
            {blogs.hasPrevPage ? <Link href={href(currentPage - 1)} className="inline-flex h-11 items-center bg-[#5B5AD1] px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-white">Previous</Link> : <span />}
            <div className="hidden gap-1 sm:flex">
              {Array.from({ length: blogs.totalPages }, (_, i) => i + 1).map((p) => (
                <Link key={p} href={href(p)} className={`inline-flex size-9 items-center justify-center rounded-full ${p === currentPage ? "bg-[#0C0C21] text-white" : "text-[#5B6478] hover:bg-[#F1F1F6]"}`}>{p}</Link>
              ))}
            </div>
            {blogs.hasNextPage ? <Link href={href(currentPage + 1)} className="inline-flex h-11 items-center bg-[#5B5AD1] px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-white">Next</Link> : <span />}
          </div>
        )}
      </Container>
      <BrandsSection />
    </div>
  );
}
