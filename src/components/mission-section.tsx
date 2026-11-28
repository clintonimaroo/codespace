// Created by Clinton Imaro on 28th November 2026.
"use client";
import { Boldonse } from "next/font/google";

const display = Boldonse({ subsets: ["latin"], weight: "400" });
const join = "https://forms.gle/hhuLVupnm2F1AGa96";
const statement = "Helping Gen Z in tech learn, build and lead.";
const para = "We are a nonprofit community backing young builders with mentorship, education and global tech opportunities. Technology can change the world, and we are here to help the next generation lead the charge.";

const Btn = () => (
  <a href={join} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-full bg-[#5B5AD1] px-6 text-[14px] font-medium text-white">Get Involved</a>
);

export default function MissionSection() {
  return (
    <section className="overflow-hidden bg-white text-[#0C0C21]">
      <style dangerouslySetInnerHTML={{ __html: "@keyframes cs-tick{from{transform:translateX(0)}to{transform:translateX(-50%)}}.cs-tick{animation:cs-tick 40s linear infinite}@media (prefers-reduced-motion:reduce){.cs-tick{animation:none}}" }} />
      <div className="mx-auto w-full max-w-[1400px] px-7 pt-20 sm:px-14 md:pt-28 lg:px-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7"><p className="text-[15px] font-medium text-[#5B5AD1]">Our mission</p><h2 className="mt-3 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[48px]">{statement}</h2></div>
          <div className="space-y-6 md:col-span-5"><p className="text-[16px] leading-[1.7] text-[#3A3F58]">{para}</p><Btn /></div>
        </div>
      </div>
      <div className="mt-16 pb-16 md:mt-20 md:pb-20">
        <div className={`cs-tick flex w-max gap-14 whitespace-nowrap ${display.className} text-[48px] text-[#5B5AD1]/15 md:text-[72px]`}>
          {Array.from({ length: 8 }).map((_, i) => <span key={i}>Network Grow Build</span>)}
        </div>
      </div>
    </section>
  );
}
