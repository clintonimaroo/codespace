import BrandsSection from "@/components/brands-section";

import { HeroImageCards } from "@/components/image-cards";
import JoinSection from "@/components/join-section";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Container from "@/components/container";

import React from "react";

const Donate = () => {
  return (
    <>
      <Container className="container grid grid-cols-1 lg:grid-cols-2 gap-5 pt-5 md:pt-20 content-center">
        <div className="flex flex-col justify-center">
          <Badge>
            <div className="size-1.5 rounded-full bg-primary" />
            DONATE
          </Badge>
          <h1 className="mt-4 font-medium text-2xl md:text-4xl leading-snug">
            Keep a Code Spacer&apos;s dream alive
          </h1>
          <p className="mt-3 text-base md:text-lg subtitle leading-relaxed">
            A lack of resources should never stand in the way of reaching one&apos;s full potential. But for many tech talents, it
            does. When you sponsor a Code Spacer you break that barrier and help someone become a step closer to fulfilling their
            dreams.
          </p>
          <div className="mt-6 divide-y divide-[#0C0C21]/[0.08] border-y border-[#0C0C21]/[0.08]">
            {[
              { amount: "$5", text: "Gets a Code Spacer access to data for a month" },
              { amount: "$150 to $200", text: "Opens the door to tech training and mentorship" },
              { amount: "Laptops", text: "With continued giving, so no career is put on hold" },
            ].map((t) => (
              <div key={t.amount} className="flex items-baseline gap-4 py-3">
                <span className="w-28 shrink-0 text-sm font-medium text-primary">{t.amount}</span>
                <span className="text-sm text-gray-700">{t.text}</span>
              </div>
            ))}
          </div>
          <Button className="mt-6 w-fit">Donate Today</Button>
        </div>
        <div className="w-full relative aspect-[16/10] hidden lg:flex">
          <HeroImageCards />
        </div>
      </Container>
      <BrandsSection />
      <JoinSection />
    </>
  );
};

export default Donate;
