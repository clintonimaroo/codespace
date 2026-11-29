// Clinton Imaro was here on 29th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import BrandsSection from "@/components/brands-section";
import JoinSection from "@/components/join-section";
import SpaceBadge from "@/components/space-badge";
import Container from "@/components/container";
import GalleryMosaic, { MosaicItem } from "@/components/gallery-mosaic";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { getPayload } from "payload";
import configPromise from "@payload-config";

export const metadata: Metadata = pageMeta("/gallery", "Gallery", "Photos from Code Space hackathons, Fusion Tech Fest and community events across Africa.");

export const revalidate = 60;

const FTF = "https://photos.app.goo.gl/7rsrtg3xNwd5VFqw5";

const highlights: MosaicItem[] = [
  { src: "/images/highlights/ftf24-03.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-10.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF, slides: ["/images/highlights/ftf24-10.jpg", "/images/highlights/ftf24-11.jpg", "/images/highlights/ftf24-13.jpg", "/images/highlights/ftf24-37.jpg"] },
  { src: "/images/highlights/ftf24-04.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-12.jpg", width: 1067, height: 1600, alt: "Fusion Tech Fest 2024", href: FTF, slides: ["/images/highlights/ftf24-12.jpg", "/images/highlights/ftf24-38.jpg"] },
  { src: "/images/highlights/ftf24-01.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-08.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF, slides: ["/images/highlights/ftf24-08.jpg", "/images/highlights/ftf24-19.jpg", "/images/highlights/ftf24-23.jpg", "/images/highlights/ftf24-32.jpg", "/images/highlights/ftf24-34.jpg"] },
  { src: "/images/highlights/ftf24-18.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-17.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-16.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-35.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF, slides: ["/images/highlights/ftf24-35.jpg", "/images/highlights/ftf24-36.jpg"] },
  { src: "/images/highlights/ftf24-27.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-02.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-30.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-24.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
  { src: "/images/highlights/ftf24-26.jpg", width: 1600, height: 1067, alt: "Fusion Tech Fest 2024", href: FTF },
];

type Media = { url?: string; width?: number; height?: number; alt?: string };
type Album = { id: string; event: string; date?: string; albumLink?: string; coverImage?: Media; photos?: Media[] };

const toItem = (m: Media | undefined, album: Album): MosaicItem | null =>
  m?.url && m.width && m.height
    ? { src: m.url, width: m.width, height: m.height, alt: m.alt || album.event, href: album.albumLink }
    : null;

async function getAlbums(): Promise<Album[]> {
  try {
    const payload = await getPayload({ config: configPromise });
    const { docs } = await payload.find({ collection: "gallery", depth: 1, limit: 100, sort: "-date" });
    return docs as unknown as Album[];
  } catch {
    try {
      const res = await fetch("https://codespaces.org/api/gallery?depth=1&limit=100&sort=-date", { next: { revalidate: 60 } });
      const json = await res.json();
      const abs = (m?: Media) => (m?.url?.startsWith("/") ? { ...m, url: `https://codespaces.org${m.url}` } : m);
      return ((json.docs ?? []) as Album[]).map((a) => ({ ...a, coverImage: abs(a.coverImage), photos: a.photos?.map((p) => abs(p) as Media) }));
    } catch {
      return [];
    }
  }
}

const highlightItems = (albums: Album[]) => {
  const items = albums.flatMap((a) =>
    (a.photos ?? []).map((m) => toItem(m, a)).filter((x): x is MosaicItem => !!x)
  );
  return items.length >= 9 ? items : [...items, ...highlights];
};

const formatDate = (d?: string) =>
  d ? new Date(d).toLocaleDateString("en-GB", { month: "long", year: "numeric" }) : "";

export default async function GalleryPage() {
  const albums = await getAlbums();
  const items = highlightItems(albums);

  return (
    <>
      <Container className="pt-10 md:pt-40 pb-10 md:pb-14">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <SpaceBadge>Our gallery</SpaceBadge>
            <h1 className="font-medium text-3xl md:text-5xl leading-tight"><span className="sr-only">Code Space gallery: </span>Who can you spot here?</h1>
          </div>
          <p className="max-w-md text-[15px] sm:text-lg subtitle">
            Events end, but the memories, connections and friendships you built live on. Find your event and relive it.
          </p>
        </div>
      </Container>

      {albums.length > 0 && (
        <Container className="pb-20 md:pb-28">
          <div className="grid gap-x-6 gap-y-10 md:gap-y-12 md:grid-cols-2">
            {albums.map((album) => (
              <Link key={album.id} href={album.albumLink || "#"} target="_blank" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F7F7F7]">
                  {album.coverImage?.url && (
                    <Image
                      src={album.coverImage.url}
                      alt={album.coverImage.alt || album.event}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 md:mt-5 md:items-start">
                  <div>
                    <h2 className="text-lg md:text-2xl font-medium leading-snug">{album.event}</h2>
                    {album.date && <p className="mt-1 text-[14px] text-[#0C0C21]/50">{formatDate(album.date)}</p>}
                  </div>
                  <span className="inline-flex h-9 shrink-0 items-center gap-2 bg-[#F7F7F7] px-3 text-[12px] md:h-10 md:px-4 md:text-[13px] font-medium uppercase tracking-[0.3px] text-[#0C0C21] transition-colors group-hover:bg-[#5B5AD1] group-hover:text-white">
                    View album
                    <ExternalLink size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      )}

      <Container className="pb-20 md:pb-28">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-medium">Highlights</h2>
          <p className="hidden sm:block text-[14px] text-[#0C0C21]/50">Moments from across our events</p>
        </div>
        <GalleryMosaic items={items} />
      </Container>

      <BrandsSection />
      <JoinSection />
    </>
  );
}
