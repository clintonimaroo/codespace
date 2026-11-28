// Created by Clinton Imaro on 28th November 2026.
import Container from "@/components/container";
import { Hero } from "@/components/Blog/parts";

export default function Loading() {
  return (
    <div className="bg-white" aria-busy="true">
      <Hero />
      <Container className="pb-24 pt-10">
        <div className="mb-6 flex gap-6">
          {[40, 72, 64, 56].map((w) => (
            <div key={w} className="h-4 animate-pulse rounded-[4px] bg-[#F1F1F6]" style={{ width: w }} />
          ))}
        </div>
        <div className="aspect-[16/7] w-full animate-pulse rounded-[4px] bg-[#F6F6FB]" />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((n) => (
            <div key={n} className="space-y-3">
              <div className="aspect-[16/10] animate-pulse rounded-[4px] bg-[#F6F6FB]" />
              <div className="h-4 w-3/4 animate-pulse rounded-[4px] bg-[#F1F1F6]" />
              <div className="h-4 w-1/2 animate-pulse rounded-[4px] bg-[#F1F1F6]" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
