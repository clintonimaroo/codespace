// Created by Clinton Imaro on 28th November 2026.
"use client";
import { useEffect, useRef } from "react";

export default function HeroReel() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);
  return (
    <section className="relative aspect-[16/9] max-h-[88vh] w-full overflow-hidden bg-[#0C0C21] md:aspect-[16/8]">
      <video
        ref={ref}
        src="https://res.cloudinary.com/djar0mexx/video/upload/v1749445414/cla8vipy2kkaaquicexh.mp4"
        poster="/images/reel/reel-04.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Highlights from Fusion Tech Fest 2024"
        className="absolute inset-0 size-full object-cover"
      />
    </section>
  );
}
