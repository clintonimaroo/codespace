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

const bands =
  "repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0 46px, transparent 46px 92px)";

const AboutPanel = ({ headerHeight = 110 }: { headerHeight?: number }) => (
  <div className="relative">
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: -headerHeight }}>
      <div className="absolute inset-0" style={{ backgroundImage: bands }} />
      <div className="absolute bottom-0 left-0 h-32 w-32 bg-[#4A49BC]" style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%)" }} />
      <div className="absolute bottom-0 right-0 h-20 w-20 bg-[#55B76F]" style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }} />
    </div>
    <Container className="relative grid grid-cols-3 gap-x-24 pt-4 pb-16 text-white">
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
