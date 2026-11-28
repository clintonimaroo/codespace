// Created by Clinton Imaro on 27th November 2026.
"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type MosaicItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label?: string;
  href?: string;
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

const Tile = ({ item, height }: { item: MosaicItem; height: number }) => {
  const w = (item.width / item.height) * height;
  const body = (
    <>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={`${Math.ceil(w)}px`}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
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
  const [width, setWidth] = useState(1272);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const target = width < 640 ? 200 : width < 1024 ? 260 : 340;
  const rows = buildRows(items, width, target);

  return (
    <div ref={ref} className="w-full flex flex-col" style={{ gap: GAP }}>
      {rows.map((r, i) => (
        <div key={i} className={cn("flex")} style={{ gap: GAP }}>
          {r.items.map((item, n) => (
            <Tile key={`${item.src}-${n}`} item={item} height={r.height} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default GalleryMosaic;
