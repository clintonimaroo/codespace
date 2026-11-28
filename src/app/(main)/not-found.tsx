// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import NotFoundView from "@/components/not-found-view";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return <NotFoundView />;
}
