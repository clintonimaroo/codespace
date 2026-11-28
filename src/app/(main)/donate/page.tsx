import BrandsSection from "@/components/brands-section";

import Image from "next/image";
import SpaceBadge from "@/components/space-badge";
import JoinSection from "@/components/join-section";

import { Button } from "@/components/ui/button";
import Container from "@/components/container";

import React from "react";

const Donate = () => {
  return (
    <>
      <Container className="pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <SpaceBadge>Donate</SpaceBadge>
            <h1 className="mt-5 font-medium text-3xl md:text-5xl leading-tight tracking-tight">
              Keep a Code Spacer&apos;s dream alive
            </h1>
            <p className="mt-5 text-lg md:text-xl subtitle leading-relaxed">
              A lack of resources should never stand in the way of reaching one&apos;s full potential. But for many tech talents, it
              does. When you sponsor a Code Spacer you break that barrier and help someone become a step closer to fulfilling their
              dreams.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { amount: "$5", text: "A month of data" },
                { amount: "$150 to $200", text: "Tech training and mentorship" },
                { amount: "Laptops", text: "So no career is put on hold" },
              ].map((t) => (
                <div key={t.text} className="rounded-xl bg-[#F7F7F7] p-4">
                  <p className="font-duplicateSans text-2xl text-[#5B5AD1]">{t.amount}</p>
                  <p className="mt-1 text-[13px] text-[#0C0C21]/60">{t.text}</p>
                </div>
              ))}
            </div>
            <Button className="mt-8 w-fit">Donate Today</Button>
          </div>
          <div className="relative hidden lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F7F7F7]">
              <Image
                src="/images/highlights/ftf24-36.jpg"
                alt="Prize winners at Fusion Tech Fest 2024"
                fill
                priority
                sizes="45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -left-8 bottom-10 w-60 overflow-hidden rounded-xl bg-white p-2 shadow-[0_10px_40px_rgba(12,12,33,0.12)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image src="/images/highlights/ftf24-10.jpg" alt="Code Spacers at Fusion Tech Fest 2024" fill sizes="240px" className="object-cover" />
              </div>
              <p className="px-2 pt-3 pb-1 text-[13px] font-medium">Fusion Tech Fest 2024</p>
            </div>
          </div>
        </div>
      </Container>
      <BrandsSection />
      <JoinSection />
    </>
  );
};

export default Donate;
