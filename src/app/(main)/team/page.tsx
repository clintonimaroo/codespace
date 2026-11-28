// Created by Clinton Imaro on 28th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import { Hero } from "@/components/Blog/parts";
import JoinSection from "@/components/join-section";

export const metadata: Metadata = pageMeta("/team", "Our Team", "Meet the people building Code Space, the Gen Z tech community in Africa.");

const Team = () => (
  <>
    <Hero label="Our Team" title="Meet the team. Coming soon." />
    <Container className="py-16 md:py-20">
      <div className="flex flex-col gap-6 bg-[#F6F6FB] p-8 md:flex-row md:items-center md:justify-between md:p-10">
        <div>
          <p className="text-[18px] font-medium text-[#0C0C21]">We&apos;re putting faces to names</p>
          <p className="mt-1 max-w-[520px] text-[14px] text-[#0C0C21]/60">The people behind the hackathons, the Slack and the programmes will be here shortly. In the meantime, get to know what we do.</p>
        </div>
        <Link href="/about-us" className="inline-flex h-11 shrink-0 items-center bg-[#5B5AD1] px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-white">
          About Code Space
        </Link>
      </div>
    </Container>
    <JoinSection />
  </>
);

export default Team;
