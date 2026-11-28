// Created by Clinton Imaro on 27th November 2026.
"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Info, Mail, Newspaper, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

export const aboutItems = [
  { name: "About Code Space", desc: "Who we are and why we started", href: "/about-us", icon: Info },
  { name: "A letter from Clinton", desc: "Our story so far, from the founder", href: "/letter", icon: Mail },
  { name: "Press", desc: "Code Space in the news", href: "/press", icon: Newspaper },
  { name: "Brand guidelines", desc: "Logos, colours and how to use them", href: "/brand-guidelines", icon: Palette },
];

const AboutMenu = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const active = aboutItems.some((i) => pathname.startsWith(i.href));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <li onMouseEnter={show} onMouseLeave={hide} className="static">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn("inline-flex items-center gap-1 font-duplicateSans hover:text-primary", (active || open) && "text-primary")}
      >
        About Us
        <ChevronDown size={14} className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>

      <div
        className={cn(
          "absolute inset-x-7 sm:inset-x-14 lg:inset-x-16 top-full z-40 -mt-4 pt-2 transition-all duration-200",
          open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1 pointer-events-none"
        )}
      >
        <div className="grid grid-cols-[1.3fr_1fr] gap-2 rounded-2xl bg-[#F7F7F7] p-2">
          <div className="grid grid-cols-2 gap-1 p-2">
            {aboutItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-primary transition-colors group-hover:bg-[#EEEEFB]">
                    <Icon size={16} />
                  </span>
                  <span>
                    <span className="block text-[14px] font-medium text-[#0C0C21]">{item.name}</span>
                    <span className="mt-0.5 block text-[13px] text-[#0C0C21]/55">{item.desc}</span>
                  </span>
                </Link>
              );
            })}
          </div>
          <Link href="/gallery" className="group relative overflow-hidden rounded-xl">
            <Image
              src="/images/highlights/ftf24-36.jpg"
              alt="Fusion Tech Fest 2024"
              fill
              sizes="420px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C21]/80 via-[#0C0C21]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <p className="text-[12px] text-white/70">Recap</p>
              <p className="text-[15px] font-medium">Fusion Tech Fest 2024</p>
            </div>
          </Link>
        </div>
      </div>
    </li>
  );
};

export default AboutMenu;
