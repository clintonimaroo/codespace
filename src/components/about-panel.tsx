// Created by Clinton Imaro on 27th November 2026.
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Info, Mail, Newspaper, Palette } from "lucide-react";
import Container from "@/components/container";

export const aboutItems = [
  { name: "About Code Space", desc: "Who we are and why we started", href: "/about-us", icon: Info, tint: "bg-[#C7F0FF]" },
  { name: "A letter from Clinton", desc: "Our story so far, from the founder", href: "/letter", icon: Mail, tint: "bg-[#FFE48A]" },
  { name: "Press", desc: "Code Space in the news", href: "/press", icon: Newspaper, tint: "bg-[#FFD9C2]" },
  { name: "Brand guidelines", desc: "Logos, colours and how to use them", href: "/brand-guidelines", icon: Palette, tint: "bg-[#E4E2FF]" },
];

const AboutPanel = () => (
  <Container className="grid grid-cols-3 gap-14 pt-4 pb-12 text-white">
    <div>
      <p className="text-[15px] font-medium">About Us</p>
      <ul className="mt-5 space-y-5">
        {aboutItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link href={item.href} className="group flex items-start gap-3">
                <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-md text-[#0C0C21] ${item.tint}`}>
                  <Icon size={18} />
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

    <div>
      <p className="text-[15px] font-medium">How Code Space started</p>
      <Link href="/letter" className="group mt-5 block">
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
          <Image src="/images/highlights/ftf24-26.jpg" alt="Fusion Tech Fest 2024" fill sizes="400px" className="object-cover" />
        </div>
        <p className="mt-4 text-[13px] text-white/75">Where we came from, what we&apos;ve built so far and where we&apos;re going next.</p>
        <span className="mt-3 inline-block text-[13px] font-medium underline underline-offset-4">Read the letter</span>
      </Link>
    </div>

    <div>
      <p className="text-[15px] font-medium">Be part of the community</p>
      <p className="mt-5 max-w-xs text-[13px] text-white/75">
        Get updates on our events, programmes and opportunities for young builders across Africa.
      </p>
      <a
        href="https://forms.gle/hhuLVupnm2F1AGa96"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex h-10 items-center rounded-full bg-white px-5 text-[13px] font-medium text-[#5B5AD1]"
      >
        Join the Community
      </a>
    </div>
  </Container>
);

export default AboutPanel;
