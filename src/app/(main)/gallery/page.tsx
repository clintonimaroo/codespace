// Clinton Imaro was here on 27th November 2026.
import BrandsSection from "@/components/brands-section";
import JoinSection from "@/components/join-section";
import SpaceBadge from "@/components/space-badge";
import Container from "@/components/container";
import GalleryMosaic, { MosaicItem } from "@/components/gallery-mosaic";
import { getPayload } from "payload";
import configPromise from "@payload-config";

export const revalidate = 60;

const highlights: MosaicItem[] = [
  { src: "/images/letter/img-1.jpg", width: 2000, height: 1333, alt: "Code Space community" },
  { src: "/images/isabella.jpg", width: 1523, height: 2000, alt: "Isabella at Fusion Tech Fest 2024" },
  { src: "/images/gallery-hero-2.jpg", width: 1200, height: 800, alt: "Fusion Tech Fest 2024" },
  { src: "/images/gallery-hero-1.jpg", width: 1200, height: 800, alt: "Fusion Tech Fest 2024" },
  { src: "/images/letter/img-2.jpg", width: 2000, height: 1333, alt: "Code Space community" },
  { src: "/images/letter/img-3.jpg", width: 2000, height: 1333, alt: "Code Space community" },
];

type Media = { url?: string; width?: number; height?: number; alt?: string };
type Album = { id: string; event: string; albumLink?: string; coverImage?: Media; photos?: Media[] };

const toItem = (m: Media | undefined, album: Album): MosaicItem | null =>
  m?.url && m.width && m.height
    ? { src: m.url, width: m.width, height: m.height, alt: m.alt || album.event, label: album.event, href: album.albumLink }
    : null;

async function getAlbums() {
  try {
    const payload = await getPayload({ config: configPromise });
    const { docs } = await payload.find({ collection: "gallery", depth: 1, limit: 100, sort: "-date" });
    return docs as unknown as Album[];
  } catch {
    return [];
  }
}

async function getItems() {
  const albums = await getAlbums();
  const items = albums.flatMap((a) =>
    [a.coverImage, ...(a.photos ?? [])].map((m) => toItem(m, a)).filter((x): x is MosaicItem => !!x)
  );
  return items.length >= 12 ? items : [...items, ...highlights];
}

export default async function GalleryPage() {
  const items = await getItems();

  return (
    <>
      <Container className="pt-32 md:pt-40 pb-10 md:pb-14">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <SpaceBadge>Code Space gallery</SpaceBadge>
            <h1 className="font-medium text-3xl md:text-5xl leading-tight">Who can you spot here?</h1>
          </div>
          <p className="max-w-md text-lg subtitle">
            Events end, but the memories, connections and friendships you built live on. We keep those moments right here.
          </p>
        </div>
      </Container>

      <Container className="pb-20 md:pb-28">
        <GalleryMosaic items={items} />
      </Container>

      <BrandsSection />
      <JoinSection />
    </>
  );
}
