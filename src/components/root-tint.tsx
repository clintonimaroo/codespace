// Created by Clinton Imaro on 29th November 2026.
"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const solid = (value: string) => {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  if (p.length > 3 && p[3] < 0.6) return null;
  return `rgb(${p[0]}, ${p[1]}, ${p[2]})`;
};

const colorAt = (y: number) => {
  for (const el of document.elementsFromPoint(window.innerWidth / 2, y)) {
    if (el === document.documentElement) break;
    const c = solid(getComputedStyle(el).backgroundColor);
    if (c) return c;
  }
  return "rgb(255, 255, 255)";
};

export default function RootTint() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    let last = "";
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    const paint = () => {
      frame = 0;
      const top = colorAt(2);
      const bottom = colorAt(window.innerHeight - 2);
      if (bottom !== last) {
        last = bottom;
        root.style.backgroundColor = bottom;
      }
      if (meta && meta.content !== top) meta.content = top;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    const timers = [150, 600, 1500].map((ms) => window.setTimeout(paint, ms));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      root.style.backgroundColor = "";
    };
  }, [pathname]);

  return null;
}
