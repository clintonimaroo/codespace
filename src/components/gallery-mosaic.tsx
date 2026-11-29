// Clinton Imaro was here on 29th November 2026.
"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type MosaicItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label?: string;
  href?: string;
  slides?: string[];
};

const GAP = 6;

const buildRows = (items: MosaicItem[], width: number, target: number) => {
  const rows: { items: MosaicItem[]; height: number }[] = [];
  let row: MosaicItem[] = [];
  let ratio = 0;
  for (const item of items) {
    row.push(item);
    ratio += item.width / item.height;
    const height = (width - GAP * (row.length - 1)) / ratio;
    if (height <= target) {
      rows.push({ items: row, height });
      row = [];
      ratio = 0;
    }
  }
  if (row.length) {
    const prev = rows.pop();
    const merged = prev ? [...prev.items, ...row] : row;
    const r = merged.reduce((sum, it) => sum + it.width / it.height, 0);
    const h = (width - GAP * (merged.length - 1)) / r;
    if (prev && h < target * 0.6) {
      rows.push(prev);
      rows.push({ items: row, height: (width - GAP * (row.length - 1)) / ratio });
    } else {
      rows.push({ items: merged, height: h });
    }
  }
  return rows;
};

const Slides = ({ item, index }: { item: MosaicItem; index: number }) => {
  const slides = item.slides ?? [item.src];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    const next = (d: number) => {
      t = setTimeout(() => {
        setI((n) => (n + 1) % slides.length);
        next(3000);
      }, d);
    };
    next(3000 + (index % 4) * 700);
    return () => clearTimeout(t);
  }, [slides.length, index]);

  return (
    <>
      {slides.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={cn("object-cover transition-opacity duration-1000", n === i ? "opacity-100" : "opacity-0")}
        />
      ))}
    </>
  );
};

const Tile = ({ item, height, index }: { item: MosaicItem; height: number; index: number }) => {
  const w = (item.width / item.height) * height;
  const body = (
    <>
      {item.slides ? (
        <Slides item={item} index={index} />
      ) : (
        <Image src={item.src} alt={item.alt} fill sizes={`${Math.ceil(w)}px`} className="object-cover" />
      )}
      {item.label && (
        <span className="absolute left-3 bottom-3 inline-flex h-7 items-center rounded-full bg-white/90 px-3 text-[12px] font-medium text-[#0C0C21] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          {item.label}
        </span>
      )}
    </>
  );
  const cls = "group relative shrink-0 overflow-hidden rounded-lg bg-[#F7F7F7]";
  const style = { width: w, height };
  return item.href ? (
    <Link href={item.href} target="_blank" className={cls} style={style}>
      {body}
    </Link>
  ) : (
    <div className={cls} style={style}>
      {body}
    </div>
  );
};

const GalleryMosaic = ({ items }: { items: MosaicItem[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    setWidth(ref.current.clientWidth);
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const [all, setAll] = useState(false);
  const w = width ?? 0;
  const narrow = w < 640;
  const target = narrow ? 200 : width < 1024 ? 260 : 340;
  const clipped = narrow && !all && items.length > 6;
  const rows = width === null ? [] : buildRows(clipped ? items.slice(0, 6) : items, w, target);

  return (
    <div ref={ref} className={cn("w-full", width === null && "min-h-[480px]")}>
      <div className="flex flex-col" style={{ gap: GAP }}>
        {rows.map((r, i) => (
          <div key={i} className="flex" style={{ gap: GAP }}>
            {r.items.map((item, n) => (
              <Tile key={`${item.src}-${n}`} item={item} height={r.height} index={i * 10 + n} />
            ))}
          </div>
        ))}
      </div>
      {width !== null && clipped && (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="mt-4 flex h-11 w-full items-center justify-center bg-[#F7F7F7] text-[13px] font-medium uppercase tracking-[0.3px] text-[#0C0C21]"
        >
          View all photos
        </button>
      )}
    </div>
  );
};

export default GalleryMosaic;
