// Created by Clinton Imaro on 28th November 2026.
import Image from "next/image";
import { what_we_do } from "@/data";

const panels: Record<string, { photo: string; line: string }> = {
  Hackathons: { photo: "/images/reel/reel-02.jpg", line: "Build for real people with real problems" },
  Challenges: { photo: "/images/reel/reel-12.jpg", line: "Fun, time-bound tasks that sharpen your skills" },
  "Virtual Events": { photo: "/images/reel/reel-05.jpg", line: "Spaces and webinars with young builders doing iconic work" },
};

export default function WhatWeDoStack() {
  return (
    <div className="relative">
      {what_we_do.map((item, i) => {
        const p = panels[item.title];
        return (
          <section key={item.title} className="sticky top-0 h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#0C0C21]" style={{ zIndex: i + 1 }}>
            {p && <Image src={p.photo} alt="" fill sizes="100vw" quality={72} className="object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/45" />
            <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-between px-5 pb-8 pt-16 md:px-10 md:pb-14 md:pt-24">
              <h3 className="max-w-[900px] font-duplicateSans text-[52px] font-extrabold leading-[0.92] tracking-[-0.02em] text-white sm:text-[72px] md:text-[104px]">{item.title}</h3>
              <div className="w-full max-w-[560px] self-end bg-[#ECEBFB] p-6 text-[#1E1B4B] md:p-9">
                {p && <p className="text-[17px] italic md:text-[19px]">{p.line}</p>}
                <p className="mt-5 text-[15px] leading-[1.65] md:text-[17px]">{item.description}</p>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
