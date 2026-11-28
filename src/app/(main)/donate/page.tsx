// Clinton Imaro was here on 27th November 2026.
import BrandsSection from "@/components/brands-section";
import JoinSection from "@/components/join-section";
import SpaceBadge from "@/components/space-badge";
import Container from "@/components/container";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const DONATE_HREF = "mailto:hello@codespaces.org?subject=I%27d%20like%20to%20donate%20to%20Code%20Space";
const KIND_HREF = "mailto:hello@codespaces.org?subject=I%27d%20like%20to%20donate%20a%20laptop";

const tiers = [
  {
    amount: "$5",
    title: "A month of data",
    body: "Keeps a Code Spacer online for a month, so they can follow classes, push code and stay in the community.",
  },
  {
    amount: "$150 to $200",
    title: "Training and mentorship",
    body: "Opens the door to a structured course and a mentor who has done it before, the jump from tutorials to real work.",
  },
  {
    amount: "A laptop",
    title: "The tool to build",
    body: "Many of our members learn on a phone or a shared machine. A laptop means their career doesn't wait.",
  },
];

const Donate = () => {
  return (
    <>
      <Container className="pt-32 md:pt-40 pb-12 md:pb-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div className="space-y-5">
            <SpaceBadge>Donate</SpaceBadge>
            <h1 className="font-medium text-3xl md:text-5xl leading-tight">Keep a Code Spacer&apos;s dream alive</h1>
            <p className="max-w-xl text-lg subtitle">
              A lack of resources should never stand in the way of someone reaching their potential. For many young builders across
              Africa, it does. Your support breaks that barrier.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={DONATE_HREF} className="inline-flex h-11 items-center rounded-full bg-[#5B5AD1] px-6 text-[14px] font-medium text-white">
                Donate today
              </Link>
              <Link href={KIND_HREF} className="inline-flex h-11 items-center rounded-full bg-[#F7F7F7] px-6 text-[14px] font-medium text-[#0C0C21]">
                Donate a laptop
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F7F7F7]">
            <Image
              src="/images/highlights/ftf24-36.jpg"
              alt="Prize winners at Fusion Tech Fest 2024"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>

      <Container className="pb-20 md:pb-28">
        <h2 className="text-2xl md:text-3xl font-medium">What your gift does</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {tiers.map((t) => (
            <div key={t.title} className="flex flex-col rounded-xl bg-[#F7F7F7] p-6 sm:p-8">
              <p className="font-duplicateSans text-4xl text-[#5B5AD1]">{t.amount}</p>
              <p className="mt-6 text-lg font-medium">{t.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#0C0C21]/60">{t.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.4fr]">
          <div className="relative min-h-[240px] overflow-hidden rounded-xl bg-[#F7F7F7]">
            <Image src="/images/highlights/ftf24-24.jpg" alt="Attendees at Fusion Tech Fest 2024" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-between gap-8 rounded-xl bg-[#0C0C21] p-6 sm:p-10 text-white">
            <div>
              <p className="text-2xl md:text-3xl font-medium leading-snug">Your support goes to Code Spacers.</p>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/65">
                Our trustees aren&apos;t paid, so donations go into data, training, laptops and the events that bring Code Spacers
                together. Want to give in kind, sponsor an event or set up something bigger? Email hello@codespaces.org.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={DONATE_HREF} className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[14px] font-medium text-[#0C0C21]">
                Donate today
              </Link>
              <Link href="mailto:hello@codespaces.org" className="inline-flex h-11 items-center rounded-full bg-white/10 px-6 text-[14px] font-medium text-white">
                Talk to us
              </Link>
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
