// Created by Clinton Imaro on 29th November 2026.
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const solid = (value: string) => {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  if (p.length > 3 && p[3] < 0.6) return null;
  return `rgb(${p[0]}, ${p[1]}, ${p[2]})`;
};

const colorAt = (y: number) => {
  const els = document.elementsFromPoint(window.innerWidth / 2, y);
  for (const el of els) {
    if ((el as HTMLElement).dataset?.barTint !== undefined) continue;
    if (el.tagName === "IMG" || el.tagName === "VIDEO" || el.tagName === "CANVAS") break;
    const c = solid(getComputedStyle(el).backgroundColor);
    if (c) return c;
  }
  return "rgb(255, 255, 255)";
};

export default function BarTint() {
  const pathname = usePathname();
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    const paint = () => {
      frame = 0;
      const t = colorAt(4);
      const b = colorAt(window.innerHeight - 4);
      if (top.current) top.current.style.backgroundColor = t;
      if (bottom.current) bottom.current.style.backgroundColor = b;
      if (meta && meta.content !== t) meta.content = t;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    const timers = [150, 600, 1500].map((ms) => window.setTimeout(paint, ms));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const later = () => {
      queue();
      timers.push(window.setTimeout(paint, 150), window.setTimeout(paint, 500));
    };
    window.addEventListener("pointerup", later);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("pointerup", later);
    };
  }, [pathname]);

  return (
    <>
      <div ref={top} data-bar-tint="" aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] bg-white md:hidden" />
      <div ref={bottom} data-bar-tint="" aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] h-[3px] bg-white md:hidden" />
    </>
  );
}
