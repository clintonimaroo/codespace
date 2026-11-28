// Created by Clinton Imaro on 28th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import BrandsSection from "@/components/brands-section";
import Container from "@/components/container";
import NoteIcon from "@/components/note-icon";
import InkPhoto from "@/components/ink-photo";
import EmailCopier from "@/components/email-copier";
import { Press } from "@/types";
import { formatDate } from "@/lib/utils";
import { Pic, hand, mono } from "@/components/Blog/parts";

export const metadata: Metadata = pageMeta("/media", "Media", "Press coverage and media resources for Code Space, the Gen Z tech community in Africa.");

const email = "media@codespaces.org";

async function getPress(): Promise<Press[]> {
  const res = await fetch(`${process.env.BASE_URL}/api/press?limit=50&depth=1&sort=-date`, { next: { revalidate: 60 } });
  const data = await res.json();
  return ((data.docs || []) as Press[]).sort((a, b) => Number(b.featured) - Number(a.featured));
}

export default async function MediaPage() {
  const press = await getPress();
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden text-[#0C0C21]">
        <InkPhoto src="/images/media/crowd-run.jpg" />
        <Container className="pointer-events-none relative flex min-h-[520px] flex-col justify-center py-24">
          <p className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#5B5AD1]">In the press</p>
          <h1 className="mt-3 max-w-[520px] text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">Catch up on what people are saying about Code Space.</h1>
        </Container>
      </section>

      <Container className="grid gap-10 py-20 md:grid-cols-2">
        {press.map((p) => (
          <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
            <Pic src={p.coverImage?.url} alt="" className="aspect-[16/10]" sizes="600px" />
            <p className={`mt-5 text-[11px] uppercase tracking-[0.08em] text-[#5B5AD1] ${mono.className}`}>{p.source} · {formatDate(p.date)}</p>
            <p className="mt-2 text-[28px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0C0C21] group-hover:underline">{p.title}</p>
          </a>
        ))}
      </Container>

      <div className="hc pb-24 pt-4">
        <style dangerouslySetInnerHTML={{ __html: '.hc a[href^="mailto"]{cursor:copy;color:#5B5AD1 !important;transition:color .35s ease,text-shadow .35s ease}.hc a[href^="mailto"]:hover{color:#A3A5B8 !important;text-shadow:0 0 24px rgba(163,165,184,.45)}' }} />
        <EmailCopier />
        <div className="flex items-center justify-center gap-8">
          <NoteIcon kind="megaphone" index={0} size={110} paper="#F1F0FC" grid="#BDBCF2" tape="#C9C8F5" />
          <div className="text-left">
            <p className={`text-[34px] leading-tight text-[#0C0C21] ${hand.className}`}>Got a story about us?</p>
            <a href={`mailto:${email}`} className={`text-[30px] text-[#5B5AD1] ${hand.className}`}>{email}</a>
          </div>
        </div>
      </div>

      <BrandsSection />
    </div>
  );
}
