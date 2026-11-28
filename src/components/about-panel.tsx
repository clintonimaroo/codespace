// Clinton Imaro was here on 28th November 2026.
"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import NoteIcon, { NoteKind } from "@/components/note-icon";
import Container from "@/components/container";

export const aboutItems = [
  { name: "About Code Space", desc: "Who we are and why we started", href: "/about-us", kind: "people" as NoteKind },
  { name: "Initiatives", desc: "Hackathons, events and programmes", href: "/events", kind: "rocket" as NoteKind },
  { name: "Our Team", desc: "The people building Code Space", href: "/team", kind: "team" as NoteKind },
  { name: "Brand assets", desc: "Logos, colours and how to use them", href: "/brand-guidelines", kind: "palette" as NoteKind },
];

export const mediaItems = [
  { name: "Blog", desc: "Stories and updates from the community", href: "/blog", kind: "notebook" as NoteKind },
  { name: "Press", desc: "Code Space in the news", href: "/media", kind: "megaphone" as NoteKind },
];

const W = 1600;
const H = 700;

const makeRays = () => {
  const cx = W / 2;
  const cy = H + 120;
  const n = 12;
  const a0 = 0.4;
  const a1 = Math.PI - 0.4;
  const step = (a1 - a0) / n;
  const R = 1500;
  const pt = (r: number, ang: number) => `${(cx + r * Math.cos(ang)).toFixed(1)},${(cy - r * Math.sin(ang)).toFixed(1)}`;
  return Array.from({ length: n }).map((_, i) => {
    const t = a0 + i * step;
    const w = step * 0.5;
    const d = step * 0.22 * (i % 2 ? 1 : -1);
    const rm = 520 + (i % 3) * 190;
    return `M${pt(190, t)} L${pt(rm, t)} L${pt(rm, t + d)} L${pt(R, t + d)} L${pt(R, t + d + w)} L${pt(rm, t + d + w)} L${pt(rm, t + w)} L${pt(190, t + w)}Z`;
  });
};

export const rayPaths = makeRays();


type Post = { id: string; title: string; featuredImage?: { url?: string; alt?: string } };

const LatestPost = () => {
  const [post, setPost] = useState<Post | null>(null);
  useEffect(() => {
    fetch("/api/blog?limit=1&sort=-createdAt&depth=1")
      .then((r) => r.json())
      .then((d) => setPost(d?.docs?.[0] || null))
      .catch(() => setPost(null));
  }, []);
  return (
    <Link href={post ? `/blog/${post.id}` : "/blog"} className="group mt-5 block">
      <div className="relative aspect-[16/9] overflow-hidden bg-white/10">
        {post?.featuredImage?.url && <Image src={post.featuredImage.url} alt={post.featuredImage.alt || post.title} fill sizes="400px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
      </div>
      <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.3px] text-white/60">Latest on the blog</p>
      <p className="mt-1 line-clamp-2 text-[14px] font-medium group-hover:underline underline-offset-4">{post?.title || "Stories from the community"}</p>
    </Link>
  );
};

const AboutPanel = ({ headerHeight = 110, menu = "about" }: { headerHeight?: number; menu?: "about" | "media" }) => (
  <div className="relative">
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: -headerHeight }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        {rayPaths.map((d, i) => (
          <path key={i} d={d} fill="#4A49BC" />
        ))}
      </svg>
    </div>
    <Container className="relative grid grid-cols-3 gap-x-24 pt-4 pb-[88px] text-white">
      <div>
        <p className="text-[15px] font-medium">{menu === "media" ? "Media" : "About Us"}</p>
        <ul className="mt-5 space-y-5">
          {(menu === "media" ? mediaItems : aboutItems).map((item, idx) => {
            return (
              <li key={item.href}>
                <Link href={item.href} className="group flex items-center gap-4">
                  <span className="inline-flex size-[58px] shrink-0 items-center justify-center">
                    <NoteIcon kind={item.kind} index={idx} />
                  </span>
                  <span>
                    <span className="block text-[14px] font-medium group-hover:underline underline-offset-4">{item.name}</span>
                    <span className="mt-0.5 block text-[13px] text-white/70">{item.desc}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {menu === "media" ? (
        <>
          <div>
            <p className="text-[15px] font-medium">Got a story to tell?</p>
            <LatestPost />
            <p className="mt-4 text-[13px] text-white/75">Code, hot takes, your journey or the thing you built at 2am. We&apos;d love it on our blog with your name on it.</p>
            <Link href="/contact-us" className="mt-3 inline-block text-[13px] font-medium underline underline-offset-4">Get in touch</Link>
          </div>

          <div>
            <p className="text-[15px] font-medium">Press enquiries</p>
            <p className="mt-5 max-w-[260px] text-[13px] text-white/75">
              Writing about Code Space? Our logos and brand rules are ready to use, and we&apos;re happy to talk.
            </p>
            <a href="mailto:hello@codespaces.org" className="mt-5 inline-flex h-11 items-center bg-white px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-[#5B5AD1]">
              Email us
            </a>
          </div>
        </>
      ) : (
        <>
          <div>
            <p className="text-[15px] font-medium">How Code Space started</p>
            <Link href="/about-us" className="group mt-5 block">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src="/images/about-dropdown.jpg" alt="Code Spacers cheering at Fusion Tech Fest" fill sizes="400px" loading="eager" className="object-cover" />
              </div>
              <p className="mt-4 text-[13px] text-white/75">Where we came from, what we&apos;ve built so far and where we&apos;re going next.</p>
              <span className="mt-3 inline-block text-[13px] font-medium underline underline-offset-4">Read our story</span>
            </Link>
          </div>

          <div>
            <p className="text-[15px] font-medium">Support the mission</p>
            <p className="mt-5 max-w-[260px] text-[13px] text-white/75">
              Your donation funds hackathons, mentorship and learning resources for young builders across Africa.
            </p>
            <Link
              href="/donate"
              className="mt-5 inline-flex h-11 items-center bg-white px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-[#5B5AD1]"
            >
              Donate today
            </Link>
          </div>
        </>
      )}
    </Container>
  </div>
);

export default AboutPanel;
