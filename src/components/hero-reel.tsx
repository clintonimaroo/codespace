// Created by Clinton Imaro on 28th November 2026.
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const shots = ["03", "17", "10", "26", "01", "36", "13", "24", "07", "30", "16", "37", "02", "27", "11", "35", "19", "04"].map((n) => `/images/highlights/ftf24-${n}.jpg`);

export default function HeroReel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % shots.length), 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative mt-10 aspect-[16/9] max-h-[88vh] w-full overflow-hidden bg-[#0C0C21] md:aspect-[16/8]">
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
