// Created by Clinton Imaro on 28th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = pageMeta("/team", "Our Team", "Meet the people building Code Space, the Gen Z tech community in Africa.");

const Team = () => <div className="min-h-[70vh] bg-white" />;

export default Team;
