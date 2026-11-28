// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function Missing() {
  notFound();
}
