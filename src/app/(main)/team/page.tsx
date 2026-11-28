// Created by Clinton Imaro on 28th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import { Hero } from "@/components/Blog/parts";
import JoinSection from "@/components/join-section";

export const metadata: Metadata = pageMeta("/team", "Our Team", "Meet the people building Code Space, the Gen Z tech community in Africa.");

const Team = () => (
  <>
    <Hero label="Our Team" title="The people building Code Space." />
    <JoinSection />
  </>
);

export default Team;
