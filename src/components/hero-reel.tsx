// Created by Clinton Imaro on 28th November 2026.
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const shots = ["04", "05", "12", "07", "02", "13", "17", "09", "08", "15", "14", "06", "19", "03", "11", "16", "18", "10", "20", "01"].map((n) => `/images/reel/reel-${n}.jpg`);

export default function HeroReel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % shots.length), 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative aspect-[16/9] max-h-[88vh] w-full overflow-hidden bg-[#0C0C21] md:aspect-[16/8]">
      {shots.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt={n === 0 ? "Code Spacers at Fusion Tech Fest 2024" : ""}
          fill
          sizes="100vw"
          quality={70}
          priority={n === 0}
          loading={n === 0 ? undefined : "eager"}
          className={`object-cover ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </section>
  );
}
