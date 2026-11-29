// Created by Clinton Imaro on 29th November 2026.
"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ChevronDown, X } from "lucide-react";
import { links } from "@/data";
import { cn } from "@/lib/utils";
import NoteIcon from "@/components/note-icon";
import { aboutItems, mediaItems } from "@/components/about-panel";
import WordmarkWhite from "@/assets/images/wordmark-white.png";

const groups: Record<string, typeof aboutItems> = { "/about-us": aboutItems, "/media": mediaItems };

const MobileMenu = ({ pathname, onClose }: { pathname: string; onClose: () => void }) => {
  const current = Object.keys(groups).find((k) => groups[k].some((i) => pathname.startsWith(i.href)));
  const [open, setOpen] = React.useState<string | null>(current ?? null);

  React.useEffect(() => {
    const color = "#5B5AD1";
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.backgroundColor;
    const prevBody = body.style.backgroundColor;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    const prevMeta = meta.content;
    html.style.backgroundColor = color;
    body.style.backgroundColor = color;
    meta.content = color;
    return () => {
      html.style.backgroundColor = prevHtml;
      body.style.backgroundColor = prevBody;
      if (created) meta?.remove();
      else if (meta) meta.content = prevMeta;
    };
  }, []);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#5B5AD1] text-white">
      <div className="relative flex items-center justify-between px-5 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <Link href="/" onClick={onClose} aria-label="Code Space home">
          <Image src={WordmarkWhite} alt="Code Space" priority className="h-[18px] w-auto" />
        </Link>
        <button type="button" onClick={onClose} aria-label="Close menu" className="inline-flex size-10 items-center justify-center bg-white text-[#5B5AD1]">
          <X size={20} />
        </button>
      </div>

      <nav className="relative flex-1 overflow-y-auto px-5">
        {links.map((link) => {
          const items = groups[link.href];
          if (!items) {
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn("flex items-center justify-between border-b border-white/20 py-5 font-duplicateSans text-[20px]", pathname.startsWith(link.href) && "underline underline-offset-[6px]")}
              >
                {link.name}
              </Link>
            );
          }
          const isOpen = open === link.href;
          return (
            <div key={link.href} className="border-b border-white/20">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : link.href)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between py-5 text-left font-duplicateSans text-[20px]"
              >
                {link.name}
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/15">
                  <ChevronDown size={18} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
                </span>
              </button>
              <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <ul className="min-h-0 space-y-5 overflow-hidden" inert={!isOpen}>
                  {items.map((item, idx) => (
                    <li key={item.href} className={cn(idx === items.length - 1 && "pb-6")}>
                      <Link href={item.href} onClick={onClose} className="flex items-center gap-4">
                        <span className="inline-flex size-12 shrink-0 items-center justify-center">
                          <NoteIcon kind={item.kind} index={idx} size={46} />
                        </span>
                        <span>
                          <span className={cn("block text-[15px] font-medium", pathname.startsWith(item.href) && "underline underline-offset-4")}>{item.name}</span>
                          <span className="mt-0.5 block text-[13px] text-white/70">{item.desc}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </nav>

      <div className="relative px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
        <a
          href="https://forms.gle/hhuLVupnm2F1AGa96"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-full items-center justify-center bg-white text-[14px] font-medium uppercase tracking-[0.3px] text-[#5B5AD1]"
        >
          Join our Community
        </a>
      </div>
    </div>
  );
};

export default MobileMenu;
