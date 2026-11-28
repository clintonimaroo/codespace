// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import BrandsSection from "@/components/brands-section";
import JoinSection from "@/components/join-section";
import Container from "@/components/container";
import { Press } from "@/types";
import { formatDate } from "@/lib/utils";
import { Canvas, CanvasNote, Pic, mono } from "@/components/Blog/parts";
import NoteIcon from "@/components/note-icon";

export const metadata: Metadata = {
  title: "Media",
  description: "Code Space in the news, plus brand assets and press contacts.",
};

async function getPress(): Promise<Press[]> {
  const res = await fetch(`${process.env.BASE_URL}/api/press?limit=50&depth=1&sort=-date`, { next: { revalidate: 60 } });
  const data = await res.json();
  return data.docs || [];
}

const Source = ({ p }: { p: Press }) => (
  <span className={`rounded-full bg-[#F1F1F6] px-2.5 py-1 text-[10.5px] uppercase tracking-[0.04em] text-[#3B3F4C] ${mono.className}`}>{p.source}</span>
);

const rays = Array.from({ length: 8 }, (_, i) => {
  const s = Math.PI * (0.05 + i * 0.12);
  const e = s + 0.06;
  return `600,420 ${600 + 900 * Math.cos(s)},${420 - 900 * Math.sin(s)} ${600 + 900 * Math.cos(e)},${420 - 900 * Math.sin(e)}`;
});

const Header = () => (
  <section className="relative overflow-hidden border-b border-[#EEEEF3] bg-[#FAFAFC]">
    <svg viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" className="absolute inset-0 size-full" aria-hidden>
      {rays.map((p, i) => <polygon key={i} points={p} fill="#F1F1F5" />)}
    </svg>
    <Container className="relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-20">
      <div>
        <p className="text-[14px] font-medium text-[#5B5AD1]">Media</p>
        <h1 className="mt-3 max-w-[500px] text-[32px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0C0C21] md:text-[38px]">Where Code Space has been featured, and how to write about us.</h1>
      </div>
      <div className="hidden h-[260px] items-center justify-center md:flex">
        <NoteIcon kind="megaphone" index={1} size={150} paper="#ECECF2" grid="#DCDCE6" />
      </div>
    </Container>
  </section>
);

export default async function MediaPage() {
  const press = await getPress();
  const lead = press.find((p) => p.featured) || press[0];
  const rest = press.filter((p) => p.id !== lead?.id);

  return (
    <div className="bg-white text-[#0C0C21]">
      <Header />
      <Container className="pb-24 pt-14">
        {press.length === 0 && (
          <div className="rounded-[4px] bg-[#F6F6FB] px-6 py-20 text-center">
            <p className="text-[18px] font-semibold">No coverage yet</p>
            <p className="mt-2 text-[14px] text-[#6B7385]">Writing about us? Email <a href="mailto:hello@codespaces.org" className="text-[#5B5AD1]">hello@codespaces.org</a>.</p>
          </div>
        )}

        {lead && (
          <a href={lead.url} target="_blank" rel="noopener noreferrer" className="group block">
            <Canvas seed={lead.id} words={[]} className="px-6 py-10 md:px-16 md:py-16">
              <div className="relative mx-auto max-w-[820px] rotate-[-2deg]">
                <Pic src={lead.coverImage?.url} alt={lead.coverImage?.alt || lead.title} className="aspect-[16/9] rounded-[6px] ring-2 ring-white/80" sizes="900px" priority />
              </div>
              <div className="absolute bottom-10 right-16 hidden md:block"><CanvasNote seed={lead.id} kind="megaphone" /></div>
            </Canvas>
            <div className="mt-10 grid gap-8 md:grid-cols-[1.05fr_1fr] md:gap-16">
              <div>
                <Source p={lead} />
                <h2 className="mt-5 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] group-hover:text-[#5B5AD1] md:text-[48px]">{lead.title}</h2>
              </div>
              <div className="md:pt-11">
                <p className="text-[14px] text-[#6B7385]">{formatDate(lead.date)}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#5B6478]">{lead.excerpt}</p>
                <p className="mt-5 text-[14px] font-semibold text-[#5B5AD1]">Read on {lead.source}</p>
              </div>
            </div>
          </a>
        )}

        {rest.length > 0 && (
          <>
            <h2 className="mt-24 text-[28px] font-semibold leading-none tracking-[-0.025em] md:text-[34px]">More coverage</h2>
            <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <Pic src={p.coverImage?.url} alt={p.coverImage?.alt || p.title} className="aspect-[16/9] rounded-[4px]" sizes="420px" />
                  <div className="mt-4"><Source p={p} /></div>
                  <h3 className="mt-3 text-[22px] font-semibold leading-[1.12] tracking-[-0.02em] group-hover:text-[#5B5AD1]">{p.title}</h3>
                  <p className="mt-2 text-[13px] text-[#6B7385]">{formatDate(p.date)}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#5B6478] line-clamp-3">{p.excerpt}</p>
                </a>
              ))}
            </div>
          </>
        )}

      </Container>
      <BrandsSection />
      <JoinSection />
    </div>
  );
}
