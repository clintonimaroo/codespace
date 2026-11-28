// Clinton Imaro was here on 27th November 2026.
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Users, Rocket, Newspaper, Shapes } from "lucide-react";
import Container from "@/components/container";

export const aboutItems = [
  { name: "About Code Space", desc: "Who we are and why we started", href: "/about-us", icon: Users },
  { name: "Initiatives", desc: "Hackathons, events and programmes", href: "/events", icon: Rocket },
  { name: "Media", desc: "Code Space in the news", href: "/press", icon: Newspaper },
  { name: "Brand assets", desc: "Logos, colours and how to use them", href: "/brand-guidelines", icon: Shapes },
];

const skyline: { h: number[]; c: string[] }[] = [
  { h: [44], c: ["#4A49BC"] },
  { h: [28, 30], c: ["#8F8EE8", "#6E6DDB"] },
  { h: [62], c: ["#7C7BE3"] },
  { h: [40, 34], c: ["#55B76F", "#4A49BC"] },
  { h: [24], c: ["#C9C8F5"] },
  { h: [70], c: ["#4A49BC"] },
  { h: [36, 26], c: ["#6E6DDB", "#C9C8F5"] },
  { h: [52], c: ["#8F8EE8"] },
  { h: [30, 40], c: ["#4A49BC", "#7C7BE3"] },
  { h: [64], c: ["#6E6DDB"] },
  { h: [34], c: ["#55B76F"] },
  { h: [48, 24], c: ["#8F8EE8", "#4A49BC"] },
  { h: [58], c: ["#7C7BE3"] },
  { h: [28], c: ["#C9C8F5"] },
  { h: [66], c: ["#4A49BC"] },
  { h: [38, 30], c: ["#6E6DDB", "#8F8EE8"] },
  { h: [46], c: ["#7C7BE3"] },
  { h: [26, 34], c: ["#C9C8F5", "#4A49BC"] },
];

const rays =
  "repeating-conic-gradient(from 270deg at 50% 100%, rgba(255,255,255,0.07) 0deg 4deg, transparent 4deg 12deg)";

const AboutPanel = ({ headerHeight = 110 }: { headerHeight?: number }) => (
  <div className="relative">
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: -headerHeight }}>
    <div className="absolute inset-0" style={{ backgroundImage: rays }} />
    <div className="absolute inset-x-0 bottom-0 flex items-end">
      {skyline.map((col, i) => (
        <div key={i} className="flex flex-1 flex-col justify-end">
          {col.h.map((h, j) => (
            <div key={j} style={{ height: h, backgroundColor: col.c[j] }} />
          ))}
        </div>
      ))}
    </div>
    </div>
    <Container className="relative grid grid-cols-3 gap-x-24 pt-4 pb-28 text-white">
      <div>
        <p className="text-[15px] font-medium">About Us</p>
        <ul className="mt-5 space-y-5">
          {aboutItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link href={item.href} className="group flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#5B5AD1]">
                    <Icon size={18} strokeWidth={1.75} />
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
        <Link href="/about-us" className="group mt-5 block">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
            <Image src="/images/highlights/ftf24-26.jpg" alt="Fusion Tech Fest 2024" fill sizes="400px" loading="eager" className="object-cover" />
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
          className="mt-5 inline-flex h-10 items-center rounded-full bg-white px-5 text-[13px] font-medium text-[#5B5AD1]"
        >
          Donate today
        </Link>
      </div>
    </Container>
  </div>
);

export default AboutPanel;
