// Clinton Imaro was here on 27th November 2026.
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Users, Rocket, Newspaper, Shapes } from "lucide-react";
import Container from "@/components/container";

export const aboutItems = [
  { name: "About Code Space", desc: "Who we are and why we started", href: "/about-us", icon: Users },
  { name: "Initiatives", desc: "Hackathons, events and programmes", href: "/events", icon: Rocket },
  { name: "Press", desc: "Code Space in the news", href: "/press", icon: Newspaper },
  { name: "Brand guidelines", desc: "Logos, colours and how to use them", href: "/brand-guidelines", icon: Shapes },
];

const doodle = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.13"><path d="M22 28l-9 9 9 9M40 28l9 9-9 9"/><path d="M104 18c-7 0-7 7-7 12s-4 7-8 7c4 0 8 2 8 7s0 12 7 12"/><path d="M128 18c7 0 7 7 7 12s4 7 8 7c-4 0-8 2-8 7s0 12-7 12"/><circle cx="150" cy="120" r="9"/><path d="M30 98h24M42 86v24"/><path d="M80 130q8-12 16 0t16 0t16 0"/><path d="M28 150l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" transform="translate(6 -26) scale(.8)"/><path d="M120 62l10 10-10 10-10-10z"/><path d="M70 70h16M70 78h10"/></svg>`
);

const AboutPanel = () => (
  <div className="relative overflow-hidden">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{ backgroundImage: `url("data:image/svg+xml,${doodle}")`, backgroundSize: "180px 180px" }}
    />
    <Container className="relative grid grid-cols-3 gap-14 pt-4 pb-12 text-white">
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
        <p className="mt-5 max-w-xs text-[13px] text-white/75">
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
