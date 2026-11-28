// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("/privacy-policy", "Privacy Policy", "How Code Space collects, uses and protects your information.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
