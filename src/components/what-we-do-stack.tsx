// Clinton Imaro was here on 29th November 2026.
import Image from "next/image";
import { Boldonse } from "next/font/google";
import { what_we_do } from "@/data";

const display = Boldonse({ subsets: ["latin"], weight: "400" });

const panels: Record<string, { photo: string; head: [string, string]; line: string }> = {
  Hackathons: { photo: "/images/highlights/ftf24-36.jpg", head: ["Build It,", "Ship It, Win It"], line: "Hackathons for real people with real problems" },
  Challenges: { photo: "/images/reel/reel-12.jpg", head: ["Sharpen", "Your Skills"], line: "Challenges that are fun, fast and time-bound" },
  "Virtual Events": { photo: "/images/reel/reel-05.jpg", head: ["Learn From", "Real Builders"], line: "Virtual events with young builders doing iconic work" },
};

export function WhatWeDoIntro() {
  return (
    <section className="bg-[#ECEBFB]">
      <div className="mx-auto grid w-full max-w-[1400px] gap-8 px-7 py-20 sm:px-14 md:grid-cols-12 md:gap-12 md:py-28 lg:px-16">
        <div className="md:col-span-7">
          <p className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#5B5AD1]">What we do</p>
          <h2 className="mt-3 max-w-[620px] text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#0C0C21] md:text-[48px]">Africa&apos;s next tech leaders are already here.</h2>
        </div>
        <div className="self-end md:col-span-5">
          <p className="text-[17px] leading-[1.7] text-[#3A3F58] md:text-[18px]">We make sure Gen Z tech talent across Africa can reach the resources, people and opportunities they need to thrive. We connect them, back them and help them move faster, through hackathons, challenges and events built around real work.</p>
        </div>
      </div>
    </section>
  );
}

export default function WhatWeDoStack() {
  return (
    <div className="relative">
      {what_we_do.map((item, i) => {
        const p = panels[item.title];
        if (!p) return null;
        return (
          <section key={item.title} className="relative h-[100svh] min-h-[600px] w-full overflow-hidden md:sticky md:top-0" style={{ zIndex: i + 1 }}>
            <div className="absolute inset-0 bg-[#0C0C21]" />
            <Image src={p.photo} alt="" fill sizes="100vw" quality={72} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/45" />
            <div className="relative mx-auto flex h-full w-full max-w-[1400px] flex-col justify-between px-7 pb-8 pt-16 sm:px-14 md:pb-14 md:pt-24 lg:px-16">
              <h3 className={`${display.className} text-[34px] leading-[1.4] text-[#EDEDED] sm:text-[52px] md:text-[72px] lg:text-[80px]`}>
                {p.head[0]}
                <br />
                {p.head[1]}
              </h3>
              <div className="w-full max-w-[620px] self-end bg-[#ECEBFB] p-6 text-[#1E1B4B] md:p-10">
                <p className="text-[18px] italic md:text-[22px]">{p.line}</p>
                <p className="mt-6 text-[16px] leading-[1.6] md:text-[20px]">{item.description}</p>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
